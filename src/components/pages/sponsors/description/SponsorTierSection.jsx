import CardItem from '../../../card/CardItem';
import useTierOpening from '../useTierOpening';

function SponsorTierSection({ tier, sponsors }) {
  const { tierRef, panelId, open, toggle, autoOpen } = useTierOpening();

  return (
    <div
      ref={tierRef}
      className={`sponsor-tier${open ? ' is-open' : ''}`}
      style={{ '--tier': tier.color, '--tier-rgb': tier.rgb }}
    >
      <h3 data-aos="fade-up">
        <button
          type="button"
          className="tier-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
        >
          {`${tier.name} - ${tier.range} Annual Contribution`}
          <svg className="tier-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>

      {
        sponsors.length > 0 ? (
          <div className='cards' onMouseEnter={autoOpen}>
            <div className="cards-container">
              <div className="cards-wrapper">
                <ul className="cards-items" data-aos="ecg-stagger">
                  {sponsors.map((sponsor) => (
                    <CardItem
                      key={sponsor.name}
                      title={sponsor.name}
                      src={sponsor.logo}
                      path={sponsor.link}
                      width="auto" // the card size comes from .sponsorship-tiers .cards-item
                      imageWidth="80%"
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
          <p data-aos="fade-up">No {tier.name} level sponsors yet.</p>
        )
      }

      {/* Under the cards, so opening it does not push them out from under the pointer */}
      <div id={panelId} className="tier-panel" role="region" aria-label={`${tier.name} benefits`}>
        <div className="tier-panel-inner">
          <p className="tier-benefits">{tier.benefits}</p>
        </div>
      </div>
    </div>
  );
}

export default SponsorTierSection;
