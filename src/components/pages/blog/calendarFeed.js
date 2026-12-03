import { keyFrom } from './dateKey'

// The public "ECGR" Google Calendar. Officers add events there; the feed address is in vercel.json.
const CALENDAR_ID = 'c_8daaa49f80e72ae13ce1d37446637f2628f79e05e95f70b1a4a6c43af391ecf5@group.calendar.google.com'
export const SUBSCRIBE_URL = `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(CALENDAR_ID)}`

const ZONE = 'America/New_York'
const MAX_REPEATS = 20000 // 50+ years of a daily event; stops an event that repeats every second
// Building a formatter is slow, and every repeat of every event needs one: make each of them once.
const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })
const clockFormat = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit' })
const dayKey = (date) => dayFormat.format(date)
const clock = (date) => clockFormat.format(date).replace(':00', '').replace(/\s/g, '').toLowerCase()
const icalKey = (t) => keyFrom(t.year, t.month, t.day)
const startKey = (t) => (t.isDate ? icalKey(t) : dayKey(t.toJSDate()))

// Google sends descriptions as HTML; only the text is wanted.
const plainText = (html) => {
  if (!html) return ''
  const doc = new DOMParser().parseFromString(html.replace(/<br\s*\/?>/gi, '\n'), 'text/html')
  return doc.body.textContent.trim()
}

export async function loadCalendar() {
  const [{ default: ICAL }, response] = await Promise.all([import('ical.js'), fetch('/calendar.ics')])
  const text = await response.text()
  if (!response.ok || !text.startsWith('BEGIN:VCALENDAR')) throw new Error('Calendar feed unavailable')
  return parseCalendar(ICAL, text)
}

function parseCalendar(ICAL, text) {
  // Events are parsed one at a time, so one that cannot be read does not take the others with it.
  const parsed = []
  const rest = text.replace(/^BEGIN:VEVENT\s[\s\S]*?^END:VEVENT\s*/gm, (event) => {
    try { parsed.push(ICAL.parse(event.trim())) } catch { /* left out */ }
    return ''
  })
  const root = new ICAL.Component(ICAL.parse(rest))
  root.getAllSubcomponents('vtimezone').forEach((zone) => {
    const timezone = new ICAL.Timezone(zone)
    if (!ICAL.TimezoneService.has(timezone.tzid)) ICAL.TimezoneService.register(timezone)
  })
  parsed.forEach((event) => root.addSubcomponent(new ICAL.Component(event)))
  const components = root.getAllSubcomponents('vevent').filter((c) => isReadable(new ICAL.Event(c, { exceptions: [] })))
  const changed = components.filter((c) => c.hasProperty('recurrence-id'))
  const masters = new Set()
  const events = components.filter((c) => !c.hasProperty('recurrence-id')).map((c) => {
    const uid = c.getFirstPropertyValue('uid')
    masters.add(uid)
    return new ICAL.Event(c, { exceptions: changed.filter((x) => x.getFirstPropertyValue('uid') === uid) })
  })
  // a changed occurrence can arrive without its series
  changed.filter((c) => !masters.has(c.getFirstPropertyValue('uid'))).forEach((c) => events.push(new ICAL.Event(c)))
  return events.filter((e) => e.component.getFirstPropertyValue('status') !== 'CANCELLED')
}

function isReadable(event) {
  try {
    if (event.isRecurrenceException()) startKey(event.recurrenceId)
    return Boolean(toEntry(event, event.startDate, event.endDate))
  } catch { return false }
}

// The first and last day a time span touches.
function daysOf(startDate, endDate) {
  if (startDate.isDate) {
    const end = endDate.clone()
    if (end.compare(startDate) > 0) end.adjust(-1, 0, 0, 0) // the end day is not included
    return { first: icalKey(startDate), last: icalKey(end) }
  }
  const a = startDate.toJSDate()
  const b = endDate.toJSDate()
  return { first: dayKey(a), last: dayKey(b > a ? new Date(b - 1) : a) }
}

function toEntry(item, startDate, endDate) {
  const a = startDate.toJSDate()
  const b = endDate.toJSDate()
  const start = startDate.isDate ? '' : clock(a)
  return {
    id: `${item.uid}-${startDate.toString()}`,
    title: item.summary || 'Event',
    ...daysOf(startDate, endDate),
    start,
    time: start && b > a ? `${start} – ${clock(b)}` : start,
    order: a.getTime(),
    place: item.location || '',
    details: plainText(item.description),
  }
}

// The repeats of an event up to a day. They are kept, so showing another month only adds what is new.
const known = new WeakMap()
function repeatsUntil(event, to) {
  if (!known.has(event)) {
    // a repeat moved to an earlier month is only found at its original date, so always go that far
    const moved = Object.values(event.exceptions).map((x) => startKey(x.recurrenceId))
    known.set(event, { list: [], reached: '', furthest: moved.sort().pop() || '' })
  }
  const series = known.get(event)
  const stop = series.furthest > to ? series.furthest : to
  try {
    series.iterator ||= event.iterator()
    while (!series.ended && series.reached <= stop) {
      const next = series.list.length < MAX_REPEATS && series.iterator.next()
      if (!next) {
        series.ended = true
      } else {
        series.reached = startKey(next)
        const { item, startDate, endDate } = event.getOccurrenceDetails(next)
        series.list.push({ item, startDate, endDate, ...daysOf(startDate, endDate) })
      }
    }
  } catch { series.ended = true } // a rule that cannot be followed: keep the repeats found so far
  return series.list
}

// Every event (repeats included) that touches the days from..to ("YYYY-MM-DD").
export function entriesBetween(events, from, to) {
  const shown = ({ first, last }) => first <= to && last >= from
  return events
    .flatMap((event) => (event.isRecurring()
      ? repeatsUntil(event, to)
        .filter((r) => shown(r) && r.item.component.getFirstPropertyValue('status') !== 'CANCELLED')
        .map((r) => toEntry(r.item, r.startDate, r.endDate))
      : [toEntry(event, event.startDate, event.endDate)].filter(shown)))
    .sort((a, b) => a.first.localeCompare(b.first) || a.order - b.order)
}
