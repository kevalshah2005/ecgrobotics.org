import React, { useMemo, useState } from 'react';
import './Shared10195.css';

/* Parse 'YYYY-MM-DD' as a local date (avoids off-by-one from UTC parsing). */
export const parseDate10195 = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const formatDate10195 = (iso, opts = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  parseDate10195(iso).toLocaleDateString('en-US', opts);

const startOfToday = () => {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
};

/*
 * Dropdown list of outreach events.
 * events: [{ title, dates?: ['YYYY-MM-DD'], time?, category?, location?, reach?, image?, images?: [], summary?, details?: [] }]
 */
const OutreachAccordion10195 = ({ events, defaultOpen = null }) => {
  const [open, setOpen] = useState(defaultOpen);
  const categories = useMemo(
    () => ['All', ...new Set(events.map((e) => e.category).filter(Boolean))],
    [events]
  );
  const [filter, setFilter] = useState('All');
  const today = startOfToday();

  const shown = events
    .map((e, i) => ({ ...e, _i: i }))
    .filter((e) => filter === 'All' || e.category === filter);

  return (
    <div className="oa-10195">
      {categories.length > 2 && (
        <div className="oa-filters-10195" role="group" aria-label="Filter outreach by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`oa-chip-10195${filter === c ? ' is-active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {shown.map((e) => {
        const isOpen = open === e._i;
        const dates = e.dates || [];
        const upcoming = dates.some((d) => parseDate10195(d) >= today);
        const details = (e.details || []).filter(Boolean);
        const panelId = `oa-panel-10195-${e._i}`;
        const pics = [e.image, ...(e.images || [])].filter(Boolean);
        return (
          <div key={e._i} className={`oa-item-10195${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="oa-header-10195"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : e._i)}
            >
              {dates.length > 0 && (
                <span className="oa-date-10195" aria-hidden="true">
                  <span className="oa-date-month-10195">
                    {formatDate10195(dates[0], { month: 'short' })}
                  </span>
                  <span className="oa-date-day-10195">
                    {formatDate10195(dates[0], { day: 'numeric' })}
                  </span>
                </span>
              )}
              <span className="oa-title-wrap-10195">
                <span className="oa-title-10195">{e.title}</span>
                <span className="oa-meta-10195">
                  {dates.length > 1
                    ? `${dates.length} visits · ${dates.map((d) => formatDate10195(d, { month: 'short', day: 'numeric' })).join(', ')}`
                    : dates.length === 1
                      ? formatDate10195(dates[0], { weekday: 'long', month: 'long', day: 'numeric' })
                      : ''}
                  {e.time ? ` · ${e.time}` : ''}
                </span>
              </span>
              <span className="oa-badges-10195">
                {e.category && <span className="oa-badge-10195">{e.category}</span>}
                {dates.length > 0 && (
                  <span className={`oa-badge-10195 ${upcoming ? 'is-upcoming' : 'is-done'}`}>
                    {upcoming ? 'Upcoming' : 'Completed'}
                  </span>
                )}
              </span>
              <span className="oa-chevron-10195" aria-hidden="true">▾</span>
            </button>

            <div id={panelId} className="oa-panel-10195" role="region" hidden={!isOpen}>
              <div className={`oa-body-10195${pics.length ? ' has-image' : ''}`}>
                {pics.length > 0 && (
                  <div className="oa-pics-10195">
                    <img src={pics[0]} alt={e.title} className="oa-image-10195" loading="lazy" />
                    {pics.length > 1 && (
                      <div className="oa-thumbs-10195">
                        {pics.slice(1).map((src) => (
                          <img key={src} src={src} alt={`${e.title} photo`} loading="lazy" />
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div>
                  {e.summary && <p className="oa-summary-10195">{e.summary}</p>}
                  {details.length > 0 && (
                    <ul className="oa-details-10195">
                      {details.map((d, j) => <li key={j}>{d}</li>)}
                    </ul>
                  )}
                  {(e.reach || e.location) && (
                    <div className="oa-facts-10195">
                      {e.reach && <span><b>Reach:</b> {e.reach}</span>}
                      {e.location && <span><b>Where:</b> {e.location}</span>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OutreachAccordion10195;
