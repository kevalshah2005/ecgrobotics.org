import { useCallback, useEffect, useState } from 'react'
import { SUBSCRIBE_URL, entriesBetween, loadCalendar } from './calendarFeed'
import MonthCalendar from './MonthCalendar'
import './EventCalendar.css'

// The club's Google Calendar, drawn by MonthCalendar.
export default function EventCalendar() {
  const [events, setEvents] = useState([])
  const [note, setNote] = useState('Loading events…')

  useEffect(() => {
    let live = true
    loadCalendar()
      .then((list) => { if (live) { setEvents(list); setNote('') } })
      .catch(() => { if (live) setNote('Events could not be loaded. Use the Google Calendar link instead.') })
    return () => { live = false }
  }, [])
  const getEntries = useCallback((from, to) => entriesBetween(events, from, to), [events])

  return <MonthCalendar getEntries={getEntries} note={note} link={SUBSCRIBE_URL} />
}
