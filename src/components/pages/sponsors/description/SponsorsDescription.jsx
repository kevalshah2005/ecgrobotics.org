import './SponsorsDescription.css'
import sponsorImage from '/assets/sponsorImage.webp'
import SponsorTierSection from './SponsorTierSection'

import SponsorCredits from '../credits/SponsorCredits'
import { tiers, sponsorsIn } from '../sponsorsData'
import useGlide from '../useGlide'

const strange = tiers[0];

const fundedItems = [
  { label: 'Materials', emoji: '🔩' },
  { label: 'Tools', emoji: '🛠️' },
  { label: 'Workspaces', emoji: '🏭' },
  { label: 'Competition expenses', emoji: '🏆' },
];

function SponsorsDescription() {
  const glide = useGlide();

  const glideToTiers = (event) => {
    event.preventDefault();
    glide(document.getElementById('sponsorship-tiers'));
  };

  return (
    <div className="sponsors-container">
      <div className="sponsors-header-container">
        <div className="sponsors-header-text">
          <h1 className="ecg-mask"><span>Sponsors</span></h1>
          <h2 className="ecg-enter" style={{ '--ecg-i': 1 }}>ECG Robotics is inspiring tomorrow’s engineers, programmers, designers, and thinkers.</h2>
          <h3 className="ecg-enter" style={{ '--ecg-i': 2 }}>But we can't do it without your help.</h3>
        </div>
      </div>
      <div className="sponsors-description-container">
        <section className="sponsors-intro">
          <div className="sponsors-intro-text" data-aos="ecg-stagger">
            <h2>Why sponsor ECG Robotics?</h2>
            <p>
              Thanks to our generous sponsors, our teams have inspired others while taking home state championship
              titles and earning places at the FIRST World Championships in Houston.
            </p>

            <h3>Your company’s donation helps fund</h3>
            <ul className="sponsors-funds">
              {fundedItems.map(({ label, emoji }) => (
                <li key={label}>
                  <span className="sponsors-funds-emoji" aria-hidden="true">{emoji}</span>
                  {label}
                </li>
              ))}
            </ul>

            <p>
              That gives students hands-on experience building not just robots, but
              <b> real-world skills </b>
              that will stay with them into college and beyond.
            </p>

            <div className="sponsors-cta">
              <a className="btn btn--outline btn--medium" href="mailto:info@ecgrobotics.org">Become a sponsor</a>
              <a className="sponsors-cta-link" href="#sponsorship-tiers" onClick={glideToTiers}>See sponsorship tiers</a>
            </div>
            <p className="sponsors-cta-note">
              Ready? Contact us at <a href="mailto:info@ecgrobotics.org">info@ecgrobotics.org</a> and ask how you can
              help build tomorrow’s engineers, programmers, designers, and thinkers.
            </p>
          </div>

          <figure className="sponsors-intro-photo" data-aos="ecg-plate" data-aos-duration="800" data-aos-delay="200">
            <img src={sponsorImage} alt="Robot with sponsor logos on it" />
          </figure>
        </section>

        <div className="sponsorship-tiers" id="sponsorship-tiers">
          <h2 data-aos="fade-up">Our Sponsors</h2>

          <div data-aos="fade-up" className="strange-tier">
            <SponsorTierSection tier={strange} sponsors={sponsorsIn(strange.key)} />
          </div>
        </div>

        <SponsorCredits />
      </div>
    </div>
  )
}

export default SponsorsDescription;
