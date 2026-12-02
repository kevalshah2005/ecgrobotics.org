// Sponsors and tiers for the sponsors page. Add a sponsor by importing its logo and adding a row below.
import GeneHaasLogo from '/assets/SponsorLogos/GeneHaasLogo.webp'
import TEConnectivityLogo from '/assets/SponsorLogos/TEConnectivityMark.svg'
import PGFoundationLogo from '/assets/SponsorLogos/PGFoundationLogo.svg'
import PublixLogo from '/assets/SponsorLogos/PublixLogo.svg'
import HarrisTeeterLogo from '/assets/SponsorLogos/HarrisTeeterLogo.svg'
import UnitedWayLogo from '/assets/SponsorLogos/UnitedWayLogo.svg'
import IFGILogo from '/assets/SponsorLogos/IFGIV3.png'
import QorvoLogo from '/assets/SponsorLogos/QorvoLogo.webp'
import IntuitiveLogo from '/assets/SponsorLogos/IntuitiveLogo.webp'
import TSFoundationLogo from '/assets/SponsorLogos/TSFoundationLogo.svg'
import AnalogDevicesLogo from '/assets/SponsorLogos/AnalogDevicesLogo.jpg'
import CotalityLogo from '/assets/SponsorLogos/CotalityMark.png'
import GDTLogo from '/assets/SponsorLogos/GDTLogo.png'
import HondaLogo from '/assets/SponsorLogos/HondaLogo.svg'
import XternLogo from '/assets/SponsorLogos/XternLogo.webp'

// Highest first. color/rgb: the tier's metal (Strange stays ECG orange). benefits: the original text.
export const tiers = [
  { key: 'strange', name: 'Strange', range: '$10,000+', color: '#ff852b', rgb: '255, 133, 43',
    benefits: 'Company name listed as Title Sponsor of ECG Robotics. Receive 10 additional organization shirts. Prominent logo placement across all robots, shirts, banners, and digital materials. All Diamond level benefits.' },
  { key: 'diamond', name: 'Diamond', range: '$7,500-$9,999', color: '#9fe8ff', rgb: '159, 232, 255',
    benefits: 'FTC and FRC demonstration at your workplace (within reasonable travel distance, upon request). Company name and logo listed on all social media profiles and outreach materials. Receive 5 additional organization shirts. Large logo on FTC & FRC robots, t-shirts, trifolds, and banners. All Platinum level benefits.' },
  { key: 'platinum', name: 'Platinum', range: '$5,000-$7,499', color: '#d6dde6', rgb: '214, 221, 230',
    benefits: 'Company promotion opportunity at full-team FRC meeting and full-teams FTC meeting upon request. Receive 2 organization shirts. Tour of our workspace for your employees or guests (upon request). All Gold level benefits.' },
  { key: 'gold', name: 'Gold', range: '$2,500-$4,999', color: '#f2c14e', rgb: '242, 193, 78',
    benefits: 'Small logo on FTC and FRC robots. Small logo on pamphlets, trifolds, banners and t-shirts. Invite to annual end-of-season banquet. All Silver level benefits.' },
  { key: 'silver', name: 'Silver', range: '$1,000-$2,499', color: '#bfc1c6', rgb: '191, 193, 198',
    benefits: 'Invitation to FTC and FRC outreach events. Custom sponsor social media post. Name/logo included in newsletter. All Bronze level benefits.' },
  { key: 'bronze', name: 'Bronze', range: '$100-$999', color: '#cd7f32', rgb: '205, 127, 50',
    benefits: 'Company logo and link on sponsors page of website. Subscription to ECG Robotics’ newsletter, featuring seasonal updates and highlights. Personalized thank you letter. Invitation to attend local FTC and FRC competitions.' },
]

// background/textColor: the card colour some logos need so their own rectangle blends in (do not drop these).
export const sponsors = [
  { name: 'Honda', level: 'strange', logo: HondaLogo, link: 'https://www.honda.com' },
  { name: 'Inventions for Good', level: 'strange', logo: IFGILogo, link: 'https://inventionsforgood.org/', background: '#d8cfc4', textColor: '#1a1a1a' },
  { name: 'P&G Foundation', level: 'diamond', logo: PGFoundationLogo, link: 'https://us.pg.com/' },
  { name: 'GENE HAAS Corp', level: 'platinum', logo: GeneHaasLogo, link: 'https://www.ghaasfoundation.org/' },
  { name: 'TE Connectivity', level: 'platinum', logo: TEConnectivityLogo, link: 'https://www.te.com', background: '#e98300' },
  { name: 'Tannenbaum-Sternberger Foundation', level: 'platinum', logo: TSFoundationLogo, link: 'https://www.tsfoundation.com', background: '#ffffff', textColor: '#1a1a1a' },
  { name: 'Analog Devices', level: 'gold', logo: AnalogDevicesLogo, link: 'https://www.analog.com', background: '#181818' },
  { name: 'Qorvo', level: 'silver', logo: QorvoLogo, link: 'https://www.qorvo.com' },
  { name: 'Intuitive', level: 'silver', logo: IntuitiveLogo, link: 'https://www.intuitive-foundation.org/' },
  { name: 'Cotality', level: 'silver', logo: CotalityLogo, link: 'https://www.cotality.com/', background: '#1d1405' },
  { name: 'GDT', level: 'bronze', logo: GDTLogo, link: 'https://www.GDT.com' },
  { name: 'United Way', level: 'bronze', logo: UnitedWayLogo, link: 'https://www.unitedwaygso.org/' },
  { name: 'Publix', level: 'bronze', logo: PublixLogo, link: 'https://www.publix.com/' },
  { name: 'Harris Teeter', level: 'bronze', logo: HarrisTeeterLogo, link: 'https://www.harristeeter.com/' },
  { name: 'Xtern Software', level: 'bronze', logo: XternLogo, link: 'https://xternsoftware.com/' },
]

export const sponsorsIn = (key) => sponsors.filter((s) => s.level === key)
