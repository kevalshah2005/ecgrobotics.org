// When a tier's benefits open and close: on click, on hover (autoOpen), or after DWELL_MS in the middle of
// the screen, and closed again once the tier has scrolled out of view.
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const DWELL_MS = 8000

export default function useTierOpening() {
  const tierRef = useRef(null)
  const panelId = useId()
  const [open, setOpen] = useState(false)
  // A tier the visitor closed by hand does not open by itself again until it has left the screen.
  const dismissed = useRef(false)

  const toggle = () => {
    if (open) dismissed.current = true
    setOpen(!open)
  }

  const autoOpen = useCallback(() => {
    if (!dismissed.current) setOpen(true)
  }, [])

  // Out of view: fold up at once. When the tier left over the top, the page under it moves up by the height
  // it loses; scroll anchoring absorbs that, and browsers without it (Safari) get the same correction here.
  useEffect(() => {
    const el = tierRef.current
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return
      dismissed.current = false
      const panel = document.getElementById(panelId)
      const { bottom, height } = el.getBoundingClientRect()
      panel.style.transition = 'none'
      flushSync(() => setOpen(false))
      const lost = height - el.getBoundingClientRect().height
      panel.style.transition = ''
      if (lost && bottom <= 0 && !CSS.supports('overflow-anchor', 'auto')) {
        window.scrollBy({ top: -lost, behavior: 'instant' })
      }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [panelId])

  useEffect(() => {
    if (open || typeof IntersectionObserver === 'undefined') return undefined
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer)
        if (entry.isIntersecting) timer = setTimeout(autoOpen, DWELL_MS)
      },
      // only the middle 20% of the screen counts
      { rootMargin: '-40% 0px -40% 0px' }
    )
    observer.observe(tierRef.current)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [open, autoOpen])

  return { tierRef, panelId, open, toggle, autoOpen }
}
