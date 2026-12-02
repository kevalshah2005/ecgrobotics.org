// The sponsor list below Strange, set like closing credits: each tier name sits between two hairlines in its
// metal, with its sponsors centred underneath.
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import './SponsorCredits.css'
import { tiers, sponsorsIn } from '../sponsorsData'
import useGlide, { reducedMotion } from '../useGlide'
import useTierOpening from '../useTierOpening'

const pad = (n) => String(n).padStart(2, '0')

// Splits a tier's benefits text into its sentences (no regex lookbehind, so older Safari can parse it).
// The closing "All Diamond level benefits." becomes a link to that tier, so the chain can be followed down.
const benefitLines = (text) => {
  const parts = text.trim().split(/\.\s+(?=[A-Z])/)
  return parts.map((part, i) => {
    const sentence = i < parts.length - 1 ? `${part}.` : part
    const inherited = sentence.match(/^All (\w+) level benefits\.?$/i)
    return { sentence, inherits: inherited ? inherited[1].toLowerCase() : null }
  })
}

// Scroll reveals. Elements marked data-spc-reveal get a data-spc-in attribute once they enter the
// viewport. The hidden "before" state only exists under [data-spc-armed], which is set here, so without JS
// (or with reduced motion) everything is simply visible.
function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === 'undefined' || reducedMotion()) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-spc-in', '')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 }
    )
    root.setAttribute('data-spc-armed', '')
    root.querySelectorAll('[data-spc-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [rootRef])
}

// Logos are sized by their own proportions: very wide wordmarks get the width, round and square marks get
// the height, and a logo that brings its own opaque box (a JPEG) fills the tile height so its edges meet the
// tile's instead of floating inside it. The logo itself is never altered.
const shapeOf = (img) => {
  if (/\.jpe?g($|\?)/i.test(img.currentSrc || img.src)) return 'box'
  const { naturalWidth: w, naturalHeight: h } = img
  if (!w || !h) return 'mid'
  const ratio = w / h
  if (ratio > 3) return 'wide'
  if (ratio < 1.3) return 'square'
  return 'mid'
}

function Logo({ sponsor }) {
  const ref = useRef(null)
  const [shape, setShape] = useState('mid')
  const measure = useCallback(() => {
    if (ref.current) setShape(shapeOf(ref.current))
  }, [])
  // a cached image can finish loading before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete) measure()
  }, [measure])
  return <img ref={ref} src={sponsor.logo} alt="" data-shape={shape} onLoad={measure} />
}

function Credit({ sponsor }) {
  return (
    <a className="spc-credit" href={sponsor.link} target="_blank" rel="noopener noreferrer">
      <span className="spc-tile" style={sponsor.background ? { backgroundColor: sponsor.background } : undefined}>
        <Logo sponsor={sponsor} />
      </span>
      <span className="spc-credit-name">
        {sponsor.name}
        <span className="spc-credit-arrow" aria-hidden="true">↗</span>
      </span>
      <span className="spc-sr"> (opens in a new tab)</span>
    </a>
  )
}

function Tier({ tier, index }) {
  const { tierRef, panelId, open, toggle, autoOpen } = useTierOpening()
  const headId = useId()
  const glide = useGlide()

  // Open an inherited tier and go there.
  const follow = (key, event) => {
    event.preventDefault()
    const section = document.getElementById(`spc-tier-${key}`)
    const button = section.querySelector('.spc-tier-toggle')
    if (button.getAttribute('aria-expanded') === 'false') button.click()
    glide(section)
    button.focus({ preventScroll: true })
  }

  return (
    <section
      ref={tierRef}
      id={`spc-tier-${tier.key}`}
      className={`spc-tier spc-tier--${tier.key}${open ? ' is-open' : ''}`}
      style={{ '--spc-metal': tier.color, '--spc-metal-rgb': tier.rgb }}
      aria-labelledby={headId}
      data-spc-reveal
    >
      <div className="spc-tier-head">
        <span className="spc-tier-num" aria-hidden="true">{pad(index + 1)}</span>
        <div className="spc-tier-line">
          <span className="spc-tier-rule spc-tier-rule--l" aria-hidden="true" />
          <h3 className="spc-tier-name" id={headId}>
            <button
              type="button"
              className="spc-tier-toggle"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={toggle}
            >
              <span className="spc-mask"><span>{tier.name}</span></span>
              <span className="spc-tier-plus" aria-hidden="true">+</span>
            </button>
          </h3>
          <span className="spc-tier-rule spc-tier-rule--r" aria-hidden="true" />
        </div>
        <p className="spc-tier-range">{tier.range}</p>
      </div>

      <ul className="spc-roll" onMouseEnter={autoOpen}>
        {sponsorsIn(tier.key).map((sponsor, j) => (
          <li key={sponsor.name} style={{ '--spc-j': j }}>
            <Credit sponsor={sponsor} />
          </li>
        ))}
      </ul>

      <div className="spc-benefits" id={panelId} role="region" aria-label={`${tier.name} benefits`}>
        <div className="spc-benefits-inner">
          <ul>
            {benefitLines(tier.benefits).map(({ sentence, inherits }, i) => (
              <li key={sentence} style={{ '--spc-b': i }}>
                {inherits ? (
                  <a
                    className="spc-inherit"
                    href={`#spc-tier-${inherits}`}
                    onClick={(event) => follow(inherits, event)}
                  >
                    {sentence}
                    <span aria-hidden="true"> ↓</span>
                  </a>
                ) : (
                  sentence
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// Every tier below Strange, which has its own box above (description/SponsorsDescription.jsx).
export default function SponsorCredits() {
  const rootRef = useRef(null)
  useReveal(rootRef)

  return (
    <div className="spc" ref={rootRef}>
      {tiers.map((tier, i) => tier.key !== 'strange' && <Tier key={tier.key} tier={tier} index={i} />)}
    </div>
  )
}
