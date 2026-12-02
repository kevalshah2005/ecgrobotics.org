import React, { useState } from 'react';
import './TeamPage10195.css';
import './shared10195/Shared10195.css';

import seasons from './seasons10195';
import SeasonView10195 from './shared10195/SeasonView10195';

import teamLogo from '/assets/logo10195.webp';
import AutoSixSamp from '/assets/FTC10195/AutoSixSamp.mp4';
import youtubeLogo from '/assets/YoutubeLogo.webp';
import instagramLogo from '/assets/InstagramLogo.webp';
import gmailLogo from '/assets/GmailLogo.png';

const current = seasons.find((s) => s.current) || seasons[0];

const socials = [
  { href: 'https://www.instagram.com/ftc10195/', icon: instagramLogo, label: 'Instagram', handle: '@ftc10195' },
  { href: 'https://www.youtube.com/@ftc10195', icon: youtubeLogo, label: 'YouTube', handle: '@ftc10195' },
  { href: 'mailto:ftc10195@ecgrobotics.org', icon: gmailLogo, label: 'Email', handle: 'ftc10195@ecgrobotics.org' },
];

const TeamPage10195 = () => {
  const [activeId, setActiveId] = useState(current.id);
  const active = seasons.find((s) => s.id === activeId) || current;

  const facts = [
    { value: '2015', label: 'Founded' },
    { value: current.team?.length || '—', label: 'Members' },
    { value: '3', label: 'High schools' },
    { value: seasons.reduce((n, s) => n + (s.awards?.length || 0), 0), label: 'Awards since 2020' },
  ];

  return (
    <div className="owls-10195">
      <div className="video-background-10195">
        <video autoPlay muted loop playsInline className="video-10195">
          <source src={AutoSixSamp} type="video/mp4" />
        </video>
        <div className="overlay-10195" />
      </div>

      {/* ── Hero ── */}
      <section className="owls-hero-10195">
        <img src={teamLogo} alt="Night Owls 10195 logo" className="owls-logo-10195" />
        <div className="owls-hero-text-10195">
          <span className="owls-kicker-10195">FIRST Tech Challenge · Team 10195</span>
          <h1 className="owls-title-10195">Night Owls</h1>
          <p className="owls-sub-10195">Greensboro, NC · ECG Robotics</p>
          <div className="owls-socials-10195">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="owls-social-10195"
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                <img src={s.icon} alt="" />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="owls-facts-10195">
        {facts.map((f) => (
          <div key={f.label} className="owls-fact-10195">
            <b>{f.value}</b>
            <span>{f.label}</span>
          </div>
        ))}
      </div>

      {/* ── Team photo + about ── */}
      <section className="owls-card-10195 owls-about-10195">
        {current.teamPhoto && (
          <figure className="owls-teamphoto-10195">
            <img src={current.teamPhoto} alt={current.teamPhotoCaption || 'Night Owls team photo'} />
            <figcaption>{current.teamPhotoCaption}</figcaption>
          </figure>
        )}
        <div className="owls-about-text-10195">
          <h2 className="owls-h2-10195">Who we are</h2>
          <p>
            Welcome to the official team page for FTC 10195, the Night Owls! Our team is made up of{' '}
            {current.team?.length} members from 3 different high schools across the Piedmont Triad Area.
            We participate in FTC to develop skills, meet new people, have fun, and, most importantly,
            promote and expand STEM in our community.
          </p>
          <p>
            Founded in 2015, we are the newest FTC team in ECG Robotics. Despite our long history, we have
            yet to go to the FIRST Tech Challenge World Championship. We hope that our hard work, innovation,
            and the generations of alumni and mentors who came before us will give us the push we need.
          </p>
          <p className="owls-hoot-10195">Houston, here we come! Hoot Hoot!</p>
        </div>
      </section>

      {/* ── Seasons ── */}
      <section className="owls-card-10195">
        <div className="owls-section-head-10195">
          <h2 className="owls-h2-10195">Seasons</h2>
          <p>Pick a season to see the team, robot, outreach and awards.</p>
        </div>

        <nav className="season-picker-10195" aria-label="Seasons">
          {seasons.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`season-pick-10195${s.id === active.id ? ' is-active' : ''}`}
              aria-pressed={s.id === active.id}
              onClick={() => setActiveId(s.id)}
            >
              <span className="season-pick-inner-10195">
                <small>{s.years}</small>
                <b>{s.name}</b>
              </span>
            </button>
          ))}
        </nav>

        <SeasonView10195 season={active} excludePhoto={current.teamPhoto} />
      </section>
    </div>
  );
};

export default TeamPage10195;
