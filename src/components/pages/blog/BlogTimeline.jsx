import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { keyOf } from './dateKey'

const DAY_MS = 24 * 60 * 60 * 1000
const PX_PER_DAY = 12       // horizontal distance for one day between posts
const CARD_WIDTH = 240
const CARD_GAP = 28         // minimum space between neighbouring cards
const START_X = 60          // where "Today" sits on the line
const MAX_LEAD_DAYS = 30    // a longer gap between today and the newest post is drawn shortened
const BREAK_PX = 180        // width of that shortened gap
const MAX_GAP_DAYS = 60     // a longer gap between two posts is drawn one card wide
const LABEL_WIDTH = 92      // keeps the dates of close posts from running together
const STEM_HEIGHT = 36      // space between the cards and the line
const END_PAD = 60

// Accepts "MM-DD-YYYY" (what posts use) or "YYYY-MM-DD"; returns a local date at midnight.
function parsePostDate(value) {
  if (!value) return null
  const parts = value.split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null
  const [a, b, c] = parts
  const date = a > 999 ? new Date(a, b - 1, c) : new Date(c, a - 1, b)
  return Number.isNaN(date.getTime()) ? null : date
}

const formatDate = (date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const daysBetween = (later, earlier) => Math.round((later - earlier) / DAY_MS)

function layoutTimeline(posts) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Newest first; posts without a usable date are left off the line.
  const dated = posts
    .map((post) => ({ post, date: parsePostDate(post.postData?.publishDate) }))
    .filter((item) => item.date)
    .sort((x, y) => y.date - x.date)

  if (dated.length === 0) return null

  const newest = dated[0].date
  const leadDays = Math.max(0, daysBetween(today, newest))
  const compressed = leadDays > MAX_LEAD_DAYS
  const newestX = START_X + (compressed ? BREAK_PX : Math.max(leadDays * PX_PER_DAY, CARD_WIDTH / 2 + CARD_GAP))

  // where the line is broken, because it is drawn shorter than real time
  const breaks = compressed ? [(START_X + newestX) / 2] : []
  let dotX = newestX
  let previousRight = -Infinity
  const items = dated.map(({ post, date }, index) => {
    const gapDays = index > 0 ? daysBetween(dated[index - 1].date, date) : 0
    if (gapDays > MAX_GAP_DAYS) {
      breaks.push(dotX + (CARD_WIDTH + CARD_GAP) / 2)
      dotX += CARD_WIDTH + CARD_GAP
    } else if (gapDays > 0) {
      dotX += Math.max(gapDays * PX_PER_DAY, LABEL_WIDTH)
    }
    // Centre the card over its date, but slide it right if it would overlap the previous card.
    const left = Math.max(dotX - CARD_WIDTH / 2, previousRight + CARD_GAP, 0)
    previousRight = left + CARD_WIDTH
    return { post, date, dotX, left }
  })

  const width = Math.max(previousRight, dotX) + END_PAD
  return { today, breaks, items, width }
}

// Entrance order for the staggered reveal; capped so late posts do not wait long.
const stagger = (index) => ({ '--ecg-i': Math.min(index, 8) })

export default function BlogTimeline({ posts }) {
  const layout = useMemo(() => layoutTimeline(posts), [posts])
  // The post whose card is hovered or focused: its connector and date light up with it.
  const [active, setActive] = useState(null)
  if (!layout) return null

  const { today, breaks, items, width } = layout
  const activeClass = (post) => (post.folderName === active ? ' is-active' : '')

  return (
    <div className="timeline-scroll" role="region" tabIndex={0} aria-label="Blog posts, newest first">
      <div className="timeline-track" style={{ width }}>
        <ol className="timeline-cards">
          {items.map(({ post, date, left }, index) => (
            <li
              key={post.folderName}
              className="timeline-item"
              style={{ marginLeft: left, width: CARD_WIDTH, ...stagger(index) }}
            >
              <Link
                to={`/blog/${post.postData.path}`}
                className="timeline-card"
                onMouseEnter={() => setActive(post.folderName)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(post.folderName)}
                onBlur={() => setActive(null)}
              >
                <div className="timeline-card-meta">
                  <span>{post.postData.author}</span>
                  <time dateTime={keyOf(date)}>{formatDate(date)}</time>
                </div>
                <h2 className="timeline-card-title">{post.postData.title}</h2>
                {post.postData.thumbnail && (
                  <img src={post.postData.thumbnail} alt="" loading="lazy" className="timeline-card-img" />
                )}
                {post.postData.description && (
                  <p className="timeline-card-description">{post.postData.description}</p>
                )}
              </Link>
            </li>
          ))}
        </ol>

        {/* Connectors from each card down to its date on the line */}
        <svg className="timeline-stems" width={width} height={STEM_HEIGHT} aria-hidden="true">
          {items.map(({ post, left, dotX }, index) => (
            <line
              key={post.folderName}
              className={`timeline-stem${activeClass(post)}`}
              style={{ ...stagger(index), transformOrigin: `${dotX}px ${STEM_HEIGHT}px` }}
              x1={left + CARD_WIDTH / 2}
              y1={0}
              x2={dotX}
              y2={STEM_HEIGHT}
            />
          ))}
        </svg>

        <div className="timeline-axis" aria-hidden="true">
          <span className="timeline-tick timeline-tick-today" style={{ left: START_X }}>
            <span className="timeline-label">Today<br />{formatDate(today)}</span>
          </span>

          {breaks.map((x) => <span key={x} className="timeline-break" style={{ left: x }} />)}

          {items.map(({ post, date, dotX }, index) => (
            <span
              key={post.folderName}
              className={`timeline-tick timeline-dot${activeClass(post)}`}
              style={{ left: dotX, ...stagger(index) }}
            >
              <span className="timeline-label">{formatDate(date)}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
