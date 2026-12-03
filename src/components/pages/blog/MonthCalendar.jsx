import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { keyOf } from './dateKey'
import './MonthCalendar.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const LINES = 5 // event lines a day can show before "+n more"; repeat(5, 25px) in MonthCalendar.css is the same number
const dateOf = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d) }
const longDate = (key) => dateOf(key).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const when = (e) => [e.first === e.last ? longDate(e.first) : `${longDate(e.first)} – ${longDate(e.last)}`, e.time].filter(Boolean).join(', ')

// Places one week's events on lines: longer events first, so their bars sit on top as in Google Calendar.
function layoutWeek(week, entries) {
  const keys = week.map(keyOf)
  const segments = entries
    .filter((e) => e.first <= keys[6] && e.last >= keys[0])
    .map((e) => ({
      e,
      from: Math.max(0, keys.findIndex((k) => k >= e.first)),
      to: e.last > keys[6] ? 6 : keys.findIndex((k) => k === e.last),
      bar: e.first !== e.last || !e.time,
    }))
    .sort((a, b) => b.bar - a.bar || (b.to - b.from) - (a.to - a.from) || a.e.order - b.e.order)
  const taken = []
  segments.forEach((s) => {
    let line = 0
    while (taken[line] && taken[line].slice(s.from, s.to + 1).some(Boolean)) line += 1
    taken[line] = taken[line] || Array(7).fill(false)
    taken[line].fill(true, s.from, s.to + 1)
    s.line = line
  })
  const full = keys.map((_, i) => segments.some((s) => s.from <= i && s.to >= i && s.line >= LINES))
  const shown = segments.filter((s) => s.line < LINES - 1 || (s.line === LINES - 1 && !full.slice(s.from, s.to + 1).some(Boolean)))
  const more = keys.map((_, i) => segments.filter((s) => s.from <= i && s.to >= i && !shown.includes(s)).length)
  return { keys, shown, more }
}

function Detail({ e }) {
  return (
    <div className="mc-detail">
      <p className="mc-detail-title">{e.title}</p>
      <p>{when(e)}</p>
      {e.place && <p>{e.place}</p>}
      {e.details && <p className="mc-detail-text">{e.details}</p>}
    </div>
  )
}

// getEntries(from, to) returns the events touching those days. note: a status line, '' for none.
export default function MonthCalendar({ getEntries, note, link }) {
  const today = new Date()
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [popup, setPopup] = useState(null) // {day, id?, x}
  const [day, setDay] = useState(keyOf(today)) // the day listed under the calendar on phones
  const board = useRef(null)
  const card = useRef(null)
  const opener = useRef(null)

  const y = month.getFullYear()
  const m = month.getMonth()
  const weekCount = Math.ceil((month.getDay() + new Date(y, m + 1, 0).getDate()) / 7)
  const weeks = Array.from({ length: weekCount }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => new Date(y, m, 1 - month.getDay() + w * 7 + d)))
  const from = keyOf(weeks[0][0])
  const to = keyOf(weeks[weekCount - 1][6])
  const entries = useMemo(() => getEntries(from, to), [getEntries, from, to])
  const on = (key) => entries.filter((e) => e.first <= key && e.last >= key)

  const go = (date) => {
    setMonth(date)
    setPopup(null)
    const current = date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth()
    setDay(keyOf(current ? today : date))
  }
  const open = (event, key, id) => {
    opener.current = event.currentTarget
    const a = event.currentTarget.getBoundingClientRect()
    setDay(key)
    setPopup({ day: key, id, x: event.clientX || a.left })
  }
  const close = () => { setPopup(null); opener.current?.focus({ preventScroll: true }) }

  // Under the day or event that opened it, or above when there is more room there; always inside the window.
  useLayoutEffect(() => {
    if (!popup || !card.current) return
    const { style } = card.current
    style.maxHeight = ''
    const { offsetWidth: w, offsetHeight: h } = card.current
    const a = opener.current.getBoundingClientRect()
    const b = board.current.getBoundingClientRect()
    const min = 108 // under the navbar
    const max = window.innerHeight - 8
    const below = max - a.bottom - 6
    const above = a.top - 6 - min
    const up = h > below && above > below
    const height = Math.min(h, Math.max(up ? above : below, 160))
    const top = up ? a.top - 6 - height : a.bottom + 6
    style.left = `${Math.max(8, Math.min(popup.x - b.left - w / 2, board.current.clientWidth - w - 8))}px`
    style.top = `${Math.max(min, Math.min(top, max - height)) - b.top}px`
    style.maxHeight = `${height}px`
    card.current.focus({ preventScroll: true })
  }, [popup])
  useEffect(() => {
    if (!popup) return undefined
    const key = (e) => { if (e.key === 'Escape') close() }
    const away = (e) => { if (!card.current?.contains(e.target) && !e.target.closest('.mc-day, .mc-event, .mc-more')) setPopup(null) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', away)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', away) }
  }, [popup])

  const list = popup ? (popup.id ? entries.filter((e) => e.id === popup.id) : on(popup.day)) : []

  return (
    <div className="mc">
      <div className="mc-bar">
        <button type="button" className="mc-today" onClick={() => go(new Date(today.getFullYear(), today.getMonth(), 1))}>Today</button>
        <button type="button" className="mc-arrow" aria-label="Previous month" onClick={() => go(new Date(y, m - 1, 1))}>‹</button>
        <button type="button" className="mc-arrow" aria-label="Next month" onClick={() => go(new Date(y, m + 1, 1))}>›</button>
        <h3 className="mc-month" aria-live="polite">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
        <p className="mc-note" role="status">{note}</p>
        {link && <a className="mc-link" href={link} target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>}
      </div>

      <div className="mc-board" ref={board}>
        <div className="mc-dows">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
        {weeks.map((week) => {
          const { keys, shown, more } = layoutWeek(week, entries)
          return (
            <div className="mc-week" key={keys[0]}>
              {week.map((d, i) => {
                const n = on(keys[i]).length
                return (
                  <button
                    type="button"
                    key={keys[i]}
                    className={`mc-day${d.getMonth() !== m ? ' is-other' : ''}${keys[i] === keyOf(today) ? ' is-today' : ''}${keys[i] === day ? ' is-picked' : ''}`}
                    style={{ gridColumn: i + 1 }}
                    aria-current={keys[i] === keyOf(today) ? 'date' : undefined}
                    tabIndex={n ? 0 : -1}
                    aria-label={`${longDate(keys[i])}, ${n} ${n === 1 ? 'event' : 'events'}`}
                    onClick={(e) => (n ? open(e, keys[i]) : (setDay(keys[i]), setPopup(null)))}
                  >
                    <span className="mc-num">{d.getDate()}</span>
                    <span className="mc-dots" aria-hidden="true">{on(keys[i]).slice(0, 3).map((e) => <i key={e.id} />)}</span>
                  </button>
                )
              })}
              {shown.map(({ e, from, to, line, bar }) => (
                <button
                  type="button"
                  key={e.id}
                  className={`mc-event${bar ? ' is-bar' : ''}${e.first < keys[from] ? ' is-cont' : ''}${e.last > keys[to] ? ' is-cut' : ''}`}
                  style={{ gridColumn: `${from + 1} / ${to + 2}`, gridRow: line + 2 }}
                  title={e.title}
                  onClick={(ev) => open(ev, keys[from], e.id)}
                >
                  {!bar && <><i aria-hidden="true" /><span className="mc-time">{e.start}</span></>}
                  <span className="mc-title">{e.title}</span>
                </button>
              ))}
              {more.map((n, i) => n > 0 && (
                <button type="button" key={keys[i]} className="mc-more" style={{ gridColumn: i + 1, gridRow: LINES + 1 }}
                  aria-label={`${n} more on ${longDate(keys[i])}`} onClick={(ev) => open(ev, keys[i])}>{n} more</button>
              ))}
            </div>
          )
        })}

        {popup && list.length > 0 && (
          <div className="mc-popup" ref={card} role="dialog" aria-label={longDate(popup.day)} tabIndex={-1}
            onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPopup(null) }}>
            <button type="button" className="mc-close" aria-label="Close" onClick={close}>×</button>
            {!popup.id && <p className="mc-popup-day">{longDate(popup.day)}</p>}
            {list.map((e) => <Detail key={e.id} e={e} />)}
          </div>
        )}
      </div>

      {/* Phones: the picked day's events */}
      <div className="mc-list" aria-live="polite">
        <p className="mc-popup-day">{longDate(day)}</p>
        {on(day).length === 0 ? <p className="mc-none">No events</p> : on(day).map((e) => <Detail key={e.id} e={e} />)}
      </div>
    </div>
  )
}
