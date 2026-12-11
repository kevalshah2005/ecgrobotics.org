import React, { useEffect, useState } from 'react';
import './Shared10195.css';
import OutreachAccordion10195, { parseDate10195, formatDate10195 } from './OutreachAccordion10195';
import CadViewer10195 from './CadViewer10195';
import ImpactCharts10195 from './ImpactCharts10195';

const today = () => {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
};
const daysUntil = (iso) => Math.round((parseDate10195(iso) - today()) / 86400000);
const byDate = (a, b) => a.date.localeCompare(b.date);

/* ── Pieces ───────────────────────────────────────── */
const Photo = ({ src, caption, contain, natural }) => (
  <figure className={`sv-photo-10195${contain ? ' is-contain' : ''}${natural ? ' is-natural' : ''}`}>
    <img src={src} alt={caption || ''} loading="lazy" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

const RobotCards = ({ items }) => (
  <div className="sv-cards-10195 is-robot">
    {items.map((s) => (
      <div key={s.name} className="sv-card-10195">
        {s.media?.img && <img className="sv-card-media-10195" src={s.media.img} alt={s.name} loading="lazy" />}
        {s.media?.video && (
          <video className="sv-card-media-10195" src={s.media.video} autoPlay muted loop playsInline />
        )}
        <h4>{s.name}</h4>
        <p>{s.description}</p>
        {s.link && (
          <a className="sv-card-link-10195" href={s.link} target="_blank" rel="noopener noreferrer">
            Watch the video →
          </a>
        )}
      </div>
    ))}
  </div>
);

const PhotoSlot = ({ label }) => (
  <div className="sv-photo-slot-10195">
    <span className="sv-slot-mark-10195" aria-hidden="true">10195</span>
    <p>{label}</p>
  </div>
);

const MemberCard = ({ m }) => (
  <div className={`member-card-10195${m.group === 'leadership' ? ' is-lead' : ''}`}>
    <p className="member-name-10195">
      {m.name}
      {m.rookie && <span className="member-rookie-10195">Rookie</span>}
    </p>
    <div className="member-roles-10195">
      {m.roles.map((r) => <span key={r} className="member-role-10195">{r}</span>)}
    </div>
  </div>
);

const AwardsList = ({ awards }) => (
  <ul className="sv-awards-10195">
    {awards.map(([event, award]) => (
      <li key={event + award}>
        <span className="sv-award-event-10195">{event}</span>
        <span className="sv-award-name-10195">{award}</span>
      </li>
    ))}
  </ul>
);

const CompetitionList = ({ competitions }) => (
  <ol className="comp-timeline-10195">
    {[...competitions].sort(byDate).map((c) => {
      const d = daysUntil(c.date);
      const upcoming = d >= 0;
      return (
        <li key={c.title + c.date} className={`comp-item-10195${upcoming ? ' is-upcoming' : ''}`}>
          <div className="comp-datebox-10195">
            <span>{formatDate10195(c.date, { month: 'short' })}</span>
            <b>{formatDate10195(c.date, { day: 'numeric' })}</b>
          </div>
          <div className="comp-body-10195">
            <h4>{c.title}</h4>
            <p className="comp-loc-10195">
              {formatDate10195(c.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              {c.location ? ` · ${c.location}` : ''}
            </p>
            {c.result && <p className="comp-result-10195">{c.result}</p>}
          </div>
          <span className={`tag-10195 ${upcoming ? 'is-upcoming' : 'is-done'}`}>
            {upcoming ? (d === 0 ? 'Today' : `${d} day${d === 1 ? '' : 's'} out`) : 'Done'}
          </span>
        </li>
      );
    })}
  </ol>
);

/* ── Photos ───────────────────────────────────────── */
const Lightbox = ({ photos, index, onClose, onMove }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onMove]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  const p = photos[index];
  return (
    <div className="lb-10195" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onMove(-1); }}>‹</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={p.src} alt={p.caption || ''} />
        <figcaption>{p.caption} · {index + 1} / {photos.length}</figcaption>
      </figure>
      <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onMove(1); }}>›</button>
      <button type="button" className="lb-close-10195" aria-label="Close" onClick={onClose}>✕</button>
    </div>
  );
};

const PhotosTab = ({ albums }) => {
  const all = albums.flatMap((a) => a.photos.map((p) => ({ ...p, caption: p.caption || a.title })));
  const [open, setOpen] = useState(null);
  let n = 0;
  return (
    <>
      {albums.map((a) => (
        <section key={a.title} className="gal-album-10195">
          <h4 className="sv-subhead-10195">{a.title}</h4>
          <div className="gal-grid-10195">
            {a.photos.map((p) => {
              const i = n++;
              return (
                <button key={p.src} type="button" className="gal-thumb-10195" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.caption || a.title}`}>
                  <img
                    src={p.src}
                    alt={p.caption || a.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.parentElement.hidden = true; }}
                  />
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {open !== null && (
        <Lightbox
          photos={all}
          index={open}
          onClose={() => setOpen(null)}
          onMove={(d) => setOpen((i) => (i + d + all.length) % all.length)}
        />
      )}
    </>
  );
};

/* ── Season view ──────────────────────────────────── */
const SeasonView10195 = ({ season, excludePhoto }) => {
  const team = season.team || [];
  const outreach = season.outreach || [];
  const awards = season.awards || [];
  const competitions = season.competitions || [];
  const robot = season.robot || {};
  const robotPhotos = robot.photos || [];
  const robotVideos = robot.videos || [];
  const earlierPhotos = robot.earlierPhotos || [];
  const gallery = season.gallery || [];
  const photoCount = gallery.reduce((n, a) => n + a.photos.length, 0);

  const tabs = [
    { key: 'OVERVIEW', label: 'Overview', show: true },
    { key: 'IMPACT', label: 'Impact', show: !!season.impact },
    { key: 'TEAM', label: `Team (${team.length})`, show: team.length > 0 },
    { key: 'ROBOT', label: 'Robot', show: !!(robot.custom || robot.showCad || robot.description || robotPhotos.length > 1) },
    { key: 'OUTREACH', label: `Outreach (${outreach.length})`, show: outreach.length > 0 },
    { key: 'COMPETITIONS', label: 'Competitions', show: competitions.length > 0 },
    { key: 'PHOTOS', label: `Photos (${photoCount})`, show: photoCount > 0 },
  ].filter((t) => t.show);

  const [tab, setTab] = useState('OVERVIEW');
  useEffect(() => setTab('OVERVIEW'), [season.id]);

  const nextComp = competitions.filter((c) => daysUntil(c.date) >= 0).sort(byDate)[0];

  const visits = outreach.reduce((n, e) => n + (e.dates?.length || 1), 0);
  const stats = [
    team.length > 0 && { value: team.length, label: 'Members' },
    outreach.length > 0 && { value: visits, label: 'Outreach events' },
    awards.length > 0 && { value: awards.length, label: awards.length === 1 ? 'Award' : 'Awards' },
    nextComp && { value: daysUntil(nextComp.date), label: `Days to ${formatDate10195(nextComp.date, { month: 'short', day: 'numeric' })} qualifier` },
    ...(season.extraStats || []),
  ].filter(Boolean);
  const pastComps = competitions.filter((c) => daysUntil(c.date) < 0);
  const mentoring = season.mentoring || [];

  const leads = team.filter((m) => m.group === 'leadership');
  const members = team.filter((m) => m.group !== 'leadership');
  // Don't repeat a photo that's already shown at the top of the page.
  const ownTeamPhoto = season.teamPhoto && season.teamPhoto !== excludePhoto;
  const heroPhoto = ownTeamPhoto
    ? { src: season.teamPhoto, caption: season.teamPhotoCaption }
    : season.seasonPhoto
      ? { src: season.seasonPhoto, caption: season.seasonPhotoCaption, natural: true }
      : robotPhotos[0];

  return (
    <div className="sv-10195" key={season.id}>
      <header className="sv-head-10195">
        <div className="sv-head-text-10195">
          <span className="sv-years-10195">
            {season.years}
            {season.current && <span className="tag-10195 is-upcoming">Current season</span>}
          </span>
          <h3 className="sv-name-10195">{season.name}</h3>
          {(season.tagline || season.dates) && (
            <p className="sv-dates-10195">{season.tagline || season.dates}</p>
          )}
        </div>
        {season.logo && <img src={season.logo} alt={`${season.name} logo`} className="sv-logo-10195" />}
      </header>

      {stats.length > 0 && (
        <div className="stat-row-10195">
          {stats.map((s) => (
            <div key={s.label} className="stat-tile-10195">
              <span className="stat-value-10195">{s.value}</span>
              <span className="stat-label-10195">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {tabs.length > 1 && (
        <div className="sv-tabs-10195" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={`sv-tab-10195${tab === t.key ? ' is-active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <div className="sv-panel-10195" key={tab}>
        {tab === 'OVERVIEW' && (
          <div className="sv-overview-10195">
            <div className="sv-overview-media-10195">
              {heroPhoto ? (
                <Photo {...heroPhoto} />
              ) : robot.showCad ? (
                <CadViewer10195 {...robot} />
              ) : (
                <PhotoSlot label={`${season.name} robot photo coming soon`} />
              )}
              {ownTeamPhoto && robotPhotos[0] && <Photo {...robotPhotos[0]} />}
              {robotPhotos[0] && tabs.some((t) => t.key === 'ROBOT') && (
                <button type="button" className="sv-link-10195" onClick={() => setTab('ROBOT')}>
                  See the robot →
                </button>
              )}
            </div>
            <div className="sv-overview-side-10195">
              {season.summary && (
                <section>
                  <h4 className="sv-subhead-10195">The season</h4>
                  <p className="sv-summary-10195">{season.summary}</p>
                </section>
              )}
              {season.highlights?.length > 0 && (
                <section>
                  <h4 className="sv-subhead-10195">Highlights</h4>
                  <ul className="sv-highlights-10195">
                    {season.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </section>
              )}
              {nextComp && (
                <section>
                  <h4 className="sv-subhead-10195">Coming up</h4>
                  <CompetitionList competitions={competitions.filter((c) => daysUntil(c.date) >= 0)} />
                </section>
              )}
              {awards.length > 0 && (
                <section>
                  <h4 className="sv-subhead-10195">Awards</h4>
                  <AwardsList awards={awards} />
                </section>
              )}
              {robot.showCad && heroPhoto && (
                <section>
                  <h4 className="sv-subhead-10195">Robot</h4>
                  <p className="sv-muted-10195">
                    {robot.name ? `${robot.name} is` : 'Our robot is'} in the works.{' '}
                    <button type="button" className="sv-link-10195 is-inline" onClick={() => setTab('ROBOT')}>
                      See the CAD →
                    </button>
                  </p>
                </section>
              )}
              {pastComps.length > 0 && !nextComp && (
                <section>
                  <h4 className="sv-subhead-10195">Results</h4>
                  <CompetitionList competitions={pastComps} />
                </section>
              )}
            </div>
          </div>
        )}

        {tab === 'IMPACT' && <ImpactCharts10195 impact={season.impact} outreach={outreach} />}

        {tab === 'TEAM' && (
          <>
            {leads.length > 0 && <h4 className="sv-subhead-10195">Leadership</h4>}
            <div className="member-grid-10195">{leads.map((m) => <MemberCard key={m.name} m={m} />)}</div>
            {members.length > 0 && <h4 className="sv-subhead-10195 is-spaced">Members</h4>}
            <div className="member-grid-10195">{members.map((m) => <MemberCard key={m.name} m={m} />)}</div>
          </>
        )}

        {tab === 'ROBOT' && (
          <>
            {!robot.custom && robot.name && <h4 className="robot-name-10195">{robot.name}</h4>}
            {!robot.custom && robot.description && <p className="robot-desc-10195">{robot.description}</p>}
            {robot.showCad && <CadViewer10195 {...robot} />}
            {!robot.custom && robot.subsystems?.length > 0 && (
              <>
                {robot.programming?.length > 0 && <h4 className="sv-subhead-10195 is-spaced">Mechanical</h4>}
                <RobotCards items={robot.subsystems} />
              </>
            )}
            {!robot.custom && robot.programming?.length > 0 && (
              <>
                <h4 className="sv-subhead-10195 is-spaced">Programming</h4>
                <RobotCards items={robot.programming} />
              </>
            )}
            {robotVideos.length > 0 && (
              <>
                <h4 className="sv-subhead-10195 is-spaced">{robot.videosTitle || 'Videos'}</h4>
                <div className="sv-videos-10195">
                  {robotVideos.map((v) => (
                    <figure key={v.src} className="sv-video-10195">
                      <video src={v.src} poster={v.poster} controls muted playsInline preload="none" />
                      {v.caption && <figcaption>{v.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </>
            )}
            {robotPhotos.length > 0 && !robot.custom && (
              <>
                {robot.photosTitle && <h4 className="sv-subhead-10195 is-spaced">{robot.photosTitle}</h4>}
                <div className="sv-gallery-10195">
                  {robotPhotos.map((p) => <Photo key={p.src} {...p} />)}
                </div>
              </>
            )}
            {earlierPhotos.length > 0 && (
              <>
                <h4 className="sv-subhead-10195 is-spaced">{robot.earlierTitle || 'Earlier versions'}</h4>
                <div className="sv-gallery-10195">
                  {earlierPhotos.map((p) => <Photo key={p.src} {...p} />)}
                </div>
              </>
            )}
            {robot.custom && (
              <>
                {robotPhotos.length > 1 && (
                  <div className="sv-gallery-10195">
                    {robotPhotos.slice(1).map((p) => <Photo key={p.src} {...p} />)}
                  </div>
                )}
                <div className="sv-legacy-10195"><robot.custom /></div>
              </>
            )}
          </>
        )}

        {tab === 'OUTREACH' && (
          <>
            {mentoring.length > 0 && (
              <section className="sv-mentoring-10195">
                <h4 className="sv-subhead-10195">Teams we mentored</h4>
                <div className="sv-cards-10195 is-tight">
                  {mentoring.map((m) => (
                    <div key={m.number} className="sv-card-10195">
                      <h4>{m.program} {m.number} · {m.name}</h4>
                      {m.focus && <p>{m.focus}</p>}
                    </div>
                  ))}
                </div>
                <h4 className="sv-subhead-10195 is-spaced">Outreach events</h4>
              </section>
            )}
            <OutreachAccordion10195 events={outreach} />
          </>
        )}

        {tab === 'COMPETITIONS' && <CompetitionList competitions={competitions} />}

        {tab === 'PHOTOS' && <PhotosTab albums={gallery} />}
      </div>
    </div>
  );
};

export default SeasonView10195;
