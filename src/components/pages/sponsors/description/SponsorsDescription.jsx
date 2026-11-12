import React from 'react'
import './SponsorsDescription.css'
import sponsorImage from '/assets/sponsorImage.webp'
import SponsorTierSection from './SponsorTierSection'

// Sponsor logos
import GeneHaasLogo from '/assets/SponsorLogos/GeneHaasLogo.webp'
import TEConnectivityLogo from '/assets/SponsorLogos/TEConnectivityMark.svg'
import PGFoundationLogo from '/assets/SponsorLogos/PGFoundationLogo.svg'
import HondaJetLogo from '/assets/SponsorLogos/HondaJetLogo.svg'
import PublixLogo from '/assets/SponsorLogos/PublixLogo.svg'
import HarrisTeeterLogo from '/assets/SponsorLogos/HarrisTeeterLogo.svg'
import UnitedWayLogo from '/assets/SponsorLogos/UnitedWayLogo.svg'
import IFGILogo from '/assets/SponsorLogos/IFGIV3.png'
import CollinsAerospaceLogo from '/assets/SponsorLogos/CollinsAerospaceLogo.svg'
import QorvoLogo from '/assets/SponsorLogos/QorvoLogo.webp'
import IntuitiveLogo from '/assets/SponsorLogos/IntuitiveLogo.webp'
import TSFoundationLogo from '/assets/SponsorLogos/TSFoundationLogo.svg'
import AnalogDevicesLogo from '/assets/SponsorLogos/AnalogDevicesLogo.jpg';
import CotalityLogo from '/assets/SponsorLogos/CotalityMark.png';
import GDTLogo from '/assets/SponsorLogos/GDTLogo.png';
import HondaLogo from '/assets/SponsorLogos/HondaLogo.svg';
import XternLogo from '/assets/SponsorLogos/XternLogo.webp';

const sponsors = [
  {
    name: 'Qorvo',
    level: 'silver',
    logo: QorvoLogo,
    link: 'https://www.qorvo.com',
  },
  {
    name: 'P&G Foundation',
    level: 'diamond',
    logo: PGFoundationLogo,
    link: 'https://us.pg.com/',
  },
  {
    name: 'GENE HAAS Corp',
    level: 'platinum',
    logo: GeneHaasLogo,
    link: 'https://www.ghaasfoundation.org/',
  },
  {
    name: 'TE Connectivity',
    level: 'platinum',
    logo: TEConnectivityLogo,
    link: 'https://www.te.com',
    background: '#e98300',
  },
  {
    name: 'Tannenbaum-Sternberger Foundation',
    level: 'platinum',
    logo: TSFoundationLogo,
    link: 'https://www.tsfoundation.com',
    background: '#ffffff',
    textColor: '#1a1a1a',
  },
  {
    name: 'Honda',
    level: 'strange',
    logo: HondaLogo,
    link: 'https://www.honda.com',
  },
  
  {
    name: 'Analog Devices',
    level: 'gold',
    logo: AnalogDevicesLogo,
    link: 'https://www.analog.com',
    background: '#181818',
  },
  
  {
    name: 'Intuitive',
    level: 'silver',
    logo: IntuitiveLogo,
    link: 'https://www.intuitive-foundation.org/',
  },
  {
    name: 'Cotality',
    level: 'silver',
    logo: CotalityLogo,
    link: 'https://www.cotality.com/',
    background: '#1d1405',
  },
  {
    name: 'GDT',
    level: 'bronze',
    logo: GDTLogo,
    link: 'https://www.GDT.com',
  },
  {
    name: 'United Way',
    level: 'bronze',
    logo: UnitedWayLogo,
    link: 'https://www.unitedwaygso.org/',
  },
  {
    name: 'Publix',
    level: 'bronze',
    logo: PublixLogo,
    link: 'https://www.publix.com/',
  },
  {
    name: 'Harris Teeter',
    level: 'bronze',
    logo: HarrisTeeterLogo,
    link: 'https://www.harristeeter.com/',
  },
  {
    name: 'Inventions for Good',
    level: 'strange',
    logo: IFGILogo,
    link: 'https://inventionsforgood.org/',
    background: '#d8cfc4',
    textColor: '#1a1a1a',
  },
   {
    name: 'Xtern Software',
    level: 'bronze',
    logo: XternLogo,
    link: 'https://xternsoftware.com/',
  },
];

const imageWidth = '80%';

const getSponsorsByLevel = (level) => {
  return sponsors.filter((sponsor) => sponsor.level.toLowerCase() === level.toLowerCase());
};

const fundedItems = [
  { label: 'Materials', emoji: '🔩' },
  { label: 'Tools', emoji: '🛠️' },
  { label: 'Workspaces', emoji: '🏭' },
  { label: 'Competition expenses', emoji: '🏆' },
];

const GLIDE_PX_PER_SECOND = 350;
const MANUAL_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];

// Slowly scrolls down to the tier list. Any wheel, touch, key or scrollbar input hands
// control straight back to the visitor.
function glideToTiers(event) {
  const target = document.getElementById('sponsorship-tiers');
  if (!target) return;
  event.preventDefault();

  const navbarHeight = document.querySelector('.navbar')?.offsetHeight ?? 0;
  const startY = window.scrollY;
  const distance = target.getBoundingClientRect().top - navbarHeight - 16;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: startY + distance, behavior: 'instant' });
    return;
  }

  const duration = Math.min(4500, Math.max(1500, (Math.abs(distance) / GLIDE_PX_PER_SECOND) * 1000));
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  let frame;
  let startTime;

  const stop = () => {
    cancelAnimationFrame(frame);
    MANUAL_SCROLL_EVENTS.forEach((name) => window.removeEventListener(name, stop));
  };
  MANUAL_SCROLL_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }));

  const step = (now) => {
    if (startTime === undefined) startTime = now;
    const progress = Math.min(1, (now - startTime) / duration);
    window.scrollTo({ top: startY + distance * easeInOut(progress), behavior: 'instant' });
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    } else {
      stop();
    }
  };
  frame = requestAnimationFrame(step);
}

function SponsorsDescription() {
  const strangeSponsors = getSponsorsByLevel('strange');
  const diamondSponsors = getSponsorsByLevel('diamond');
  const platinumSponsors = getSponsorsByLevel('platinum');
  const goldSponsors = getSponsorsByLevel('gold');
  const silverSponsors = getSponsorsByLevel('silver');
  const bronzeSponsors = getSponsorsByLevel('bronze');
  const honorableMentionSponsors = getSponsorsByLevel('honorable mention');

  // 'auto' lets the sponsor card size come from .sponsorship-tiers .cards-item in the CSS.
  const cardWidth = 'auto';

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
          <h1 data-aos="fade-up">Our Sponsors</h1>

          <div data-aos="fade-up" className="strange-tier">
            <div className="strange-tier-inner">
              <SponsorTierSection
                tier="strange"
                title="Strange - $10,000+ Annual Contribution"
                description="Company name listed as Title Sponsor of ECG Robotics. Receive 10 additional organization shirts. Prominent logo placement across all robots, shirts, banners, and digital materials. All Diamond level benefits."
                sponsors={strangeSponsors}
                fallback="No Strange level sponsors yet."
                width={cardWidth}
                imageWidth={imageWidth}
              />
            </div>
          </div>

          <SponsorTierSection
            tier="diamond"
            title="Diamond - $7,500-$9,999 Annual Contribution"
            description="FTC and FRC demonstration at your workplace (within reasonable travel distance, upon request). Company name and logo listed on all social media profiles and outreach materials. Receive 5 additional organization shirts. Large logo on FTC & FRC robots, t-shirts, trifolds, and banners. All Platinum level benefits."
            sponsors={diamondSponsors}
            fallback="No diamond sponsors yet."
            width={cardWidth}
            imageWidth={imageWidth}
          />

          <SponsorTierSection
            tier="platinum"
            title="Platinum - $5,000-$7,499 Annual Contribution"
            description="Company promotion opportunity at full-team FRC meeting and full-teams FTC meeting upon request. Receive 2 organization shirts. Tour of our workspace for your employees or guests (upon request). All Gold level benefits."
            sponsors={platinumSponsors}
            fallback="No platinum sponsors yet."
            width={cardWidth}
            imageWidth={imageWidth}
          />

          <SponsorTierSection
            tier="gold"
            title="Gold - $2,500-$4,999 Annual Contribution"
            description="Small logo on FTC and FRC robots. Small logo on pamphlets, trifolds, banners and t-shirts. Invite to annual end-of-season banquet. All Silver level benefits."
            sponsors={goldSponsors}
            fallback="No gold sponsors yet."
            width={cardWidth}
            imageWidth={imageWidth}
          />

          <SponsorTierSection
            tier="silver"
            title="Silver - $1,000-$2,499 Annual Contribution"
            description="Invitation to FTC and FRC outreach events. Custom sponsor social media post. Name/logo included in newsletter. All Bronze level benefits."
            sponsors={silverSponsors}
            fallback="No silver sponsors yet."
            width={cardWidth}
            imageWidth={imageWidth}
          />

          <SponsorTierSection
            tier="bronze"
            title="Bronze - $100-$999 Annual Contribution"
            description="Company logo and link on sponsors page of website. Subscription to ECG Robotics’ newsletter, featuring seasonal updates and highlights. Personalized thank you letter. Invitation to attend local FTC and FRC competitions."
            sponsors={bronzeSponsors}
            fallback="No bronze sponsors yet."
            width={cardWidth}
            imageWidth={imageWidth}
          />
        </div>
      </div>
    </div>
  )
}

export default SponsorsDescription;
