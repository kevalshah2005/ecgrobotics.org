import React, { useState } from 'react';
import './Shared10195.css';

/*
 * Impact charts for a season (shown in the "Impact" tab).
 * Fed by season.impact in seasons10195.js:
 *   hours:  [{ label, value }]   → donut (volunteer hours by type)
 *   people: [{ label, value }]   → bars  (people reached by kind of event)
 * Outreach events by category is counted automatically from season.outreach.
 * Colors were checked for color-blind separation against the dark panel.
 */
const SERIES = ['#ee7420', '#4a8ef0', '#00a888', '#9887ef'];
const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

/* Visually hidden table so screen readers get the numbers too. */
const DataTable = ({ caption, rows, unit }) => (
  <table className="ic-sr-10195">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">Category</th><th scope="col">{unit}</th></tr></thead>
    <tbody>
      {rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{fmt(r.value)}</td></tr>)}
    </tbody>
  </table>
);

/* ── Donut ─────────────────────────────────────────── */
const arc = (cx, cy, r0, r1, a0, a1) => {
  const p = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = p(r1, a0), [x1, y1] = p(r1, a1), [x2, y2] = p(r0, a1), [x3, y3] = p(r0, a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${large} 0 ${x3} ${y3}Z`;
};

const Donut = ({ title, rows, unit, centerLabel }) => {
  const [hover, setHover] = useState(null);
  const total = rows.reduce((n, r) => n + r.value, 0);
  const MIN = 0.03; // tiny slices get a sliver you can still see and hover
  const shares = rows.map((r) => Math.max(r.value / total, MIN));
  const sum = shares.reduce((a, b) => a + b, 0);
  let a = 0;
  const segs = rows.map((r, i) => {
    const span = (shares[i] / sum) * Math.PI * 2;
    const s = { ...r, i, a0: a, a1: a + span };
    a += span;
    return s;
  });
  const active = hover !== null ? rows[hover] : null;

  return (
    <figure className="ic-card-10195">
      <figcaption className="ic-title-10195">{title}</figcaption>
      <div className="ic-donut-wrap-10195">
        <svg viewBox="0 0 200 200" className="ic-donut-10195" role="img" aria-label={`${title}: ${rows.map((r) => `${r.label} ${fmt(r.value)}`).join(', ')}`}>
          {segs.map((s) => (
            <path
              key={s.label}
              d={arc(100, 100, 62, hover === s.i ? 96 : 92, s.a0, s.a1)}
              fill={SERIES[s.i]}
              className="ic-seg-10195"
              style={{ opacity: hover === null || hover === s.i ? 1 : 0.35 }}
              onMouseEnter={() => setHover(s.i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
          <text x="100" y="98" textAnchor="middle" className="ic-donut-value-10195">
            {fmt(active ? active.value : total)}
          </text>
          <text x="100" y="118" textAnchor="middle" className="ic-donut-label-10195">
            {active ? `${Math.round((active.value / total) * 100)}% · ${active.label.toLowerCase()}` : centerLabel}
          </text>
        </svg>
        <ul className="ic-legend-10195">
          {rows.map((r, i) => (
            <li
              key={r.label}
              className={hover === i ? 'is-active' : ''}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="ic-swatch-10195" style={{ background: SERIES[i] }} aria-hidden="true" />
              <span className="ic-legend-name-10195">{r.label}</span>
              <b>{fmt(r.value)}</b>
            </li>
          ))}
        </ul>
      </div>
      <DataTable caption={title} rows={rows} unit={unit} />
    </figure>
  );
};

/* ── Horizontal bars ───────────────────────────────── */
const Bars = ({ title, rows, unit, note, wide, color = SERIES[0] }) => {
  const [hover, setHover] = useState(null);
  const max = Math.max(...rows.map((r) => r.value));
  const total = rows.reduce((n, r) => n + r.value, 0);
  return (
    <figure className={`ic-card-10195${wide ? ' is-wide' : ''}`}>
      <figcaption className="ic-title-10195">{title}</figcaption>
      <ul className="ic-bars-10195" aria-hidden="true">
        {rows.map((r, i) => (
          <li
            key={r.label}
            className={hover === i ? 'is-active' : hover !== null ? 'is-dim' : ''}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="ic-bar-label-10195">{r.label}</span>
            <span className="ic-bar-track-10195">
              <span className="ic-bar-10195" style={{ width: `${Math.max((r.value / max) * 100, 1.2)}%`, background: color }} />
              {hover === i && (
                <span className="ic-tip-10195">
                  {fmt(r.value)} {unit.toLowerCase()} · {Math.round((r.value / total) * 100)}%
                </span>
              )}
            </span>
            <b className="ic-bar-value-10195">{fmt(r.value)}</b>
          </li>
        ))}
      </ul>
      {note && <p className="ic-note-10195">{note}</p>}
      <DataTable caption={title} rows={rows} unit={unit} />
    </figure>
  );
};

const ImpactCharts10195 = ({ impact, outreach = [] }) => {
  const counts = {};
  outreach.forEach((e) => {
    const c = e.category || 'Other';
    counts[c] = (counts[c] || 0) + (e.dates?.length || 1);
  });
  const byCategory = Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="ic-10195">
      {impact.intro && <p className="ic-intro-10195">{impact.intro}</p>}
      <div className="ic-grid-10195">
        {impact.hours?.length > 0 && (
          <Donut title="Volunteer hours" rows={impact.hours} unit="Hours" centerLabel="total hours" />
        )}
        {byCategory.length > 1 && (
          <Bars title="Outreach visits, by category" rows={byCategory} unit="Visits" color={SERIES[1]} />
        )}
        {impact.people?.length > 0 && (
          <Bars title="People reached, by kind of event" rows={impact.people} unit="People" note={impact.peopleNote} wide />
        )}
      </div>
      {impact.source && <p className="ic-source-10195">{impact.source}</p>}
    </div>
  );
};

export default ImpactCharts10195;
