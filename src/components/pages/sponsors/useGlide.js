// Slow, interruptible scroll to a section of the sponsors page.
import { useCallback, useEffect, useRef } from 'react'

const PX_PER_SECOND = 350
const MANUAL_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown']

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

// Any wheel, touch, key or scrollbar input hands control straight back to the visitor.
// Returns a function that stops the glide.
function glideTo(target) {
  const navbarHeight = document.querySelector('.navbar')?.offsetHeight ?? 0
  const remaining = () => target.getBoundingClientRect().top - navbarHeight - 16
  const distance = remaining()
  const scrollBy = (top) => window.scrollBy({ top, behavior: 'instant' })

  if (reducedMotion()) {
    scrollBy(distance)
    return () => {}
  }

  const duration = Math.min(4500, Math.max(1500, (Math.abs(distance) / PX_PER_SECOND) * 1000))
  let frame
  let startTime

  const stop = () => {
    cancelAnimationFrame(frame)
    MANUAL_SCROLL_EVENTS.forEach((name) => window.removeEventListener(name, stop))
  }
  MANUAL_SCROLL_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }))

  // Steered by what is left to the target, so a tier folding up on the way does not throw it off.
  const step = (now) => {
    if (startTime === undefined) startTime = now
    const progress = Math.min(1, (now - startTime) / duration)
    scrollBy(remaining() - distance * (1 - easeInOut(progress)))
    if (progress < 1) frame = requestAnimationFrame(step)
    else stop()
  }
  frame = requestAnimationFrame(step)
  return stop
}

// Returns glide(element). A new glide, or leaving the page, stops the one under way.
export default function useGlide() {
  const stop = useRef(null)
  useEffect(() => () => stop.current?.(), [])
  return useCallback((target) => {
    stop.current?.()
    stop.current = glideTo(target)
  }, [])
}
