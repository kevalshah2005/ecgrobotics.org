import React, { useEffect, useId, useRef, useState } from 'react';
import CardItem from '../../../card/CardItem';

// How long a tier has to sit in the middle of the screen before its benefits open on their own.
const DWELL_MS = 8000;

function SponsorTierSection({ tier, title, description, sponsors, fallback, width, imageWidth }) {
  const [open, setOpen] = useState(false);
  // Once a visitor closes a tier themselves, hover and the dwell timer stop reopening it.
  const [dismissed, setDismissed] = useState(false);
  const tierRef = useRef(null);
  const panelId = useId();

  const autoOpen = () => {
    if (!dismissed) setOpen(true);
  };

  const toggle = () => {
    if (open) setDismissed(true);
    setOpen(!open);
  };

  // Fold the benefits back up once the tier has scrolled completely out of view, and forget a
  // manual close so the tier behaves fresh next time it comes back.
  useEffect(() => {
    const el = tierRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        setOpen(false);
        setDismissed(false);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Open the benefits once this tier has stayed in the middle band of the viewport for DWELL_MS.
  useEffect(() => {
    if (open || dismissed) return undefined;
    const el = tierRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          timer = setTimeout(() => setOpen(true), DWELL_MS);
        }
      },
      // Shrink the viewport to its middle 20% so only a centered tier counts.
      { rootMargin: '-40% 0px -40% 0px' }
    );
    observer.observe(el);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [open, dismissed]);

  return (
    <div ref={tierRef} className={`sponsor-tier tier-${tier}${open ? ' is-open' : ''}`}>
      <h2 data-aos="fade-up">
        <button
          type="button"
          className="tier-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          {title}
          <svg className="tier-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h2>

      <div id={panelId} className="tier-panel" role="region" aria-label="Benefits">
        <div className="tier-panel-inner">
          <p className="tier-benefits">{description}</p>
        </div>
      </div>

      {
        sponsors.length > 0 ? (
          <div className='cards' onMouseEnter={autoOpen}>
            <div className="cards-container">
              <div className="cards-wrapper">
                <ul className="cards-items" data-aos="ecg-stagger">
                  {sponsors.map((sponsor, index) => (
                    <CardItem
                      key={sponsor.name + index}
                      title={sponsor.name}
                      src={sponsor.logo}
                      path={sponsor.link}
                      width={width}
                      imageWidth={imageWidth}
                      backgroundColor={sponsor.background}
                      textColor={sponsor.textColor}
                      glowColor="rgba(var(--tier-rgb), 0.4)"
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <p data-aos="fade-up">{fallback}</p>
        )
      }
    </div>
  );
}

export default SponsorTierSection;
