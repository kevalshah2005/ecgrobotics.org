/*
 * ─────────────────────────────────────────────────────────────
 *  NIGHT OWLS 10195 — ALL SEASONS
 *  The Seasons section of the team page is built from this list
 *  (newest first). The current season's details live in
 *  SEASON2627_10195/seasonData10195.js.
 *
 *  Each season can have any of these; anything left out is just hidden:
 *    teamPhoto, teamPhotoCaption, logo
 *    robot: { name, description, photos: [{ src, caption }], onshapeUrl, modelFile, image, subsystems, custom }
 *    awards: [['Event', 'Award']]
 *    competitions: [{ title, date: 'YYYY-MM-DD', location, result }]
 *    team: [{ name, roles: [], group: 'leadership' | 'member', rookie }]
 *    outreach: [{ title, dates, category, image, images, summary, details, reach }]
 *    gallery: [{ title: 'Album name', photos: [{ src, caption }] }]  → Photos tab
 *
 *  Old-season robot photos: drop the image in /public/assets/FTC10195/
 *  and add it to that season's robot.photos.
 * ─────────────────────────────────────────────────────────────
 */
import * as biobuzz from './SEASON2627_10195/seasonData10195';
import { events as decodeOutreach } from './DECODE10195/Outreach10195';
import SOAR10195 from './INTOTHEDEEP10195/SOAR10195';

/* Photos from the team Media drive live in /public/assets/FTC10195/gallery/ */
const G = '/assets/FTC10195/gallery/';
const ph = (name) => ({ src: G + name + '.jpg' });

/* Turns the old "Name ✨ROOKIE✨" + "🌟 Captain + 🛠️ Mechanical" lists into team entries. */
const fromLegacy = (names, roles) =>
  names.map((raw, i) => {
    const rookie = raw.includes('ROOKIE');
    const name = raw.replace(/✨ROOKIE✨/g, '').trim();
    const roleList = roles[i].split('+').map((r) => r.trim()).filter(Boolean);
    const lead = /🌟|⭐/.test(roles[i]);
    return { name, roles: roleList, group: lead ? 'leadership' : 'member', rookie };
  });

const seasons = [
  {
    id: 'BIOBUZZ',
    name: biobuzz.season.name,
    years: '2026–2027',
    dates: biobuzz.season.dates,
    current: true,
    logo: biobuzz.season.logo,
    tagline: biobuzz.season.tagline,
    teamPhoto: biobuzz.season.teamPhoto,
    teamPhotoCaption: biobuzz.season.teamPhotoCaption,
    seasonPhoto: biobuzz.season.seasonPhoto,
    seasonPhotoCaption: biobuzz.season.seasonPhotoCaption,
    robot: { ...biobuzz.robot, showCad: true },
    awards: [],
    competitions: biobuzz.competitions,
    team: biobuzz.teamMembers,
    outreach: biobuzz.outreachEvents,
  },
  {
    id: 'DECODE',
    name: 'DECODE',
    years: '2025–2026',
    dates: 'September 2025 - March 2026',
    logo: '/assets/FTC10195/DecodeLogo.webp',
    teamPhoto: '/assets/10195_2025teampic.webp',
    teamPhotoCaption: 'The 2025–26 Night Owls',
    robot: {
      photos: [
        { src: G + 'states-robot-field.jpg', caption: 'Our DECODE robot on the field at the NC State Championship' },
        { src: G + 'qual-robot.jpg', caption: 'Competing at a qualifier' },
        { src: G + 'r5w-robot-front.jpg', caption: 'The Robot in 5 Weeks build' },
        { src: '/assets/Blog/ECGR/RI5W10195Bot.webp', caption: 'Showing off the robot at Robot in 5 Weeks' },
      ],
    },
    gallery: [
      { title: 'NC State Championship', photos: ['states-robot-field', 'states-alliance', 'states-drive-team', 'states-match', 'states-pit', 'states-members'].map(ph) },
      { title: 'Qualifiers', photos: ['qual-robot', 'qual-driver', 'qual-match', 'qual-celebrate', 'qual-pit', 'qual-members'].map(ph) },
      { title: 'Scrimmage', photos: ['scrimmage-robot', 'scrimmage-match'].map(ph) },
      { title: 'Robot in 5 Weeks', photos: ['r5w-robot-side', 'r5w-robot-front', 'r5w-build', 'r5w-team'].map(ph) },
      { title: 'Build Season', photos: ['build-1', 'build-2', 'build-3', 'build-4', 'build-5', 'build-6'].map(ph) },
      { title: 'Kickoff', photos: ['kickoff-presenting', 'kickoff-demo', 'kickoff-audience', 'kickoff-lunch'].map(ph) },
    ],
    awards: [
      // TODO: add DECODE awards, e.g. ['Sanford Qualifier', 'Inspire Award Winner'],
    ],
    team: fromLegacy(
      ['Shanmukh Malyala', 'Ethan Kim', 'Hashini Karthik', 'Nikhil Nataraju', 'Gunjan Verma', 'Altijani Ahmed', 'Aiden Li ✨ROOKIE✨', 'Samarth Vejju', 'Aryan Khowala', 'Ishanvi Golla', 'Samit Sinha', 'Namita Chaudhary', 'Atharva Gupta ✨ROOKIE✨', 'Ved Jha ✨ROOKIE✨', 'Jessie Stinson ✨ROOKIE✨'],
      ['🌟 Captain + 🛠️ Mechanical', '🌟 Captain + 💻 Programming', '🌟 Secretary + 💻 Programming + 📷 Marketing', '⭐🛠️ Lead Mechanical', '⭐💻 Lead Programming + 📷 Marketing', '⭐🌐 Lead Outreach', '⭐📷 Lead Marketing', '💻 Programming', '🛠️ Mechanical', '💻 Programming', '🛠️ Mechanical', '🛠️ Mechanical + 📷 Marketing', '🛠️ Mechanical', '🛠️ Mechanical', '🛠️ Mechanical + 📷 Marketing']
    ),
    outreach: decodeOutreach,
  },
  {
    id: 'INTOTHEDEEP',
    name: 'INTO THE DEEP',
    years: '2024–2025',
    dates: 'August 2024 - February 2025',
    logo: '/assets/FTC10195/IntoTheDeepLogo.webp',
    teamPhoto: '/assets/FTC10195/TeamAtStates.jpg',
    teamPhotoCaption: 'The 2024–25 Night Owls at the NC State Championship',
    robot: {
      name: 'SOAR',
      photos: [
        { src: '/assets/FTC10195/SOAR.png', caption: 'SOAR, our INTO THE DEEP robot', contain: true },
        { src: '/assets/Blog/10195/CPE4.JPG', caption: 'SOAR on the field at the Carolina Premier Event' },
      ],
      custom: SOAR10195,
    },
    gallery: [
      { title: 'Carolina Premier Event', photos: ['cpe-members', 'cpe-dinner'].map(ph) },
    ],
    awards: [
      ['Salem Qualifier', 'Inspire Award 2nd Place'],
      ['Sanford Qualifier', 'Inspire Award Winner & Finalist Alliance'],
      ['NC State Championship', 'Innovate Award 2nd Place'],
      ['LOKI', 'Intelligent Integration Award Winner'],
      ['Carolina Premier Event', '3rd Place Alliance'],
    ],
    team: fromLegacy(
      ['Nikhil Nataraju', 'Ethan Kim ✨ROOKIE✨', 'Altijani Ahmed', 'Samarth Vejju ✨ROOKIE✨', 'Shanmukh Malyala', 'Aryan Khowala', 'Hashini Karthik ✨ROOKIE✨', 'Ishanvi Golla ✨ROOKIE✨', 'Samit Sinha ✨ROOKIE✨', 'Gunjan Verma ✨ROOKIE✨', 'Namita Chaudhary ✨ROOKIE✨', 'Dev Patel ✨ROOKIE✨', 'Mark Man', 'Sahasra Karthick ✨ROOKIE✨'],
      ['🌟 Captain + 🛠️ Lead Mechanical', '⭐💻 Lead Programming', '⭐🌐 Lead Outreach', '⭐📷 Lead Marketing', '🛠️ Mechanical', '🛠️ Mechanical', '💻 Programming + 📷 Marketing', '💻 Programming + 📷 Marketing', '🛠️ Mechanical', '💻 Programming + 📷 Marketing', '🛠️ Mechanical + 📷 Marketing', '🛠️ Mechanical', '💻 Programming', '💻 Programming']
    ),
    outreach: [
      {
        title: 'Bricksboro',
        category: 'Community',
        image: '/assets/FTC10195/Bricksboro2.jpg',
        reach: '2000+ people',
        details: [
          'Attended Bricksboro, a large LEGO event in Greensboro, where we spread information about FIRST',
          'We encouraged kids to take an interest in STEM by providing a hands-on experience',
        ],
      },
      {
        title: "Miriam P. Brenner Children's Museum",
        category: 'Community',
        image: '/assets/FTC10195/ChildrensMuseum1.jpg',
        reach: '150+ interested people',
        details: [
          'Held multiple exhibitions for interested children and families',
          'Gathered contact info from interested parents',
        ],
      },
      {
        title: 'Roboween',
        category: 'Community',
        image: '/assets/FTC10195/Roboween1.png',
        reach: '2000+ people',
        details: [
          'Attended at a local church, where kids were trick or treating',
          'While they were trick or treating, we gave them some insights about ECG Robotics and what we do as an organization',
        ],
      },
      {
        title: 'CAD Camp in Gambhiraopet Village, India',
        category: 'International',
        image: '/assets/FTC10195/India1.jpeg',
        reach: '25+ students',
        details: [
          'Hosted foundational AutoCAD camps at ZPSS School in Telangana, India, for 25+ students',
          'Raised $700+ to help fund 20+ laptops and establish a school computer lab',
          'Secured matching sponsorship from Gilbarco to double community impact',
        ],
      },
      {
        title: 'Scouting of America',
        category: 'Community',
        image: '/assets/FTC10195/Scout.png',
        reach: '60+ interested people',
        details: [
          'Introduced STEM and FIRST to girls from the ages of 10-17 years',
          'These girls were able to not only see the robot but use the robot and get hands on experience',
        ],
      },
    ],
  },
  {
    id: 'CENTERSTAGE',
    name: 'CENTERSTAGE',
    years: '2023–2024',
    robot: { photos: [] }, // TODO: add a robot photo
    awards: [
      ['Southern Guilford Qualifier', 'Motivate Award Winner'],
      ['Sanford Qualifier', 'Connect Award Winner'],
      ['NC State Championship', 'Motivate Award'],
    ],
  },
  {
    id: 'POWERPLAY',
    name: 'POWERPLAY',
    years: '2022–2023',
    robot: { photos: [] }, // TODO: add a robot photo
    awards: [['Smithfield Qualifier', 'Connect Award Winner']],
  },
  {
    id: 'FREIGHTFRENZY',
    name: 'FREIGHT FRENZY',
    years: '2021–2022',
    robot: { photos: [] }, // TODO: add a robot photo
    awards: [
      ['Sanford Qualifier', 'Connect Award Winner'],
      ['Remote 4 Qualifier', 'Control Award Winner & Inspire Award 3rd Place'],
    ],
  },
  {
    id: 'ULTIMATEGOAL',
    name: 'ULTIMATE GOAL',
    years: '2020–2021',
    robot: { photos: [] }, // TODO: add a robot photo
    awards: [
      ['NC FTC 2 Qualifier', 'Motivate Award Winner & Inspire Award 3rd Place'],
      ['NC FTC 9 Qualifier', 'Inspire Award Winner'],
    ],
  },
];

export default seasons;
