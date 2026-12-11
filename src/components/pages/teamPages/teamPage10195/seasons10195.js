/*
 * ─────────────────────────────────────────────────────────────
 *  NIGHT OWLS 10195 — ALL SEASONS
 *  The Seasons section of the team page is built from this list
 *  (newest first). The current season's details live in
 *  SEASON2627_10195/seasonData10195.js.
 *
 *  Each season can have any of these; anything left out is just hidden:
 *    teamPhoto, teamPhotoCaption, logo
 *    robot: { name, description, photos: [{ src, caption }], onshapeUrl, modelFile, image, subsystems, programming, custom }
 *      subsystems/programming items: { name, description, media?: { img | video }, link? }
 *    awards: [['Event', 'Award']]
 *    competitions: [{ title, date: 'YYYY-MM-DD', location, result }]
 *    team: [{ name, roles: [], group: 'leadership' | 'member', rookie }]
 *    outreach: [{ title, dates, category, image, images, summary, details, reach }]
 *    gallery: [{ title: 'Album name', photos: [{ src, caption }] }]  → Photos tab
 *    summary, highlights: [string], extraStats: [{ value, label }], mentoring: [{ program, number, name, focus }]
 *
 *  Old-season robot photos: drop the image in /public/assets/FTC10195/
 *  and add it to that season's robot.photos.
 * ─────────────────────────────────────────────────────────────
 */
import * as biobuzz from './SEASON2627_10195/seasonData10195';
import { events as decodeOutreach } from './DECODE10195/Outreach10195';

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
    /* Season details below come from the team's 2025–26 engineering notebook (Superhuman/Coda doc). */
    summary:
      'DECODE was a shooting game, and we built two robots for it. V1 sorted balls with a color-sensing spindexer and aimed with a tracking turret. After a rough first scrimmage we rebuilt from scratch: V2 is lighter and smaller, and its sorting never slows down intaking or shooting. V2 went on to win the Southeast Guilford qualifier as the #1 seed and take home the Inspire Award. Off the field, we kept growing our outreach locally and around the world through our Five Rings project.',
    highlights: [
      'Won Southeast Guilford Qualifier 2 as the #1-ranked alliance captain (with FTC 9990), plus the Inspire Award',
      'Innovate Award at the Pinnacle Classical Academy Qualifier and 2nd place Control Award at the NC State Championship',
      'Presented the camera vision and wiring workshops at the DECODE kickoff (camera vision with FTC 5795)',
      '2nd place at Robot in 5 Weeks, a robot built by our new and rookie members, plus a spot in the top-four exhibition match',
      'Ran an online CAD camp for a school in India as part of Five Rings, our plan to bring STEM programs to all five continents',
      'Interviewed by WCNC news while demoing our tennis-ball shooter at the STEAM Expo',
    ],
    extraStats: [
      { value: '30,557', label: 'People reached' },
      { value: '969', label: 'Outreach hours' },
      { value: '1,317', label: 'Total volunteer hours' },
    ],
    /* Impact tab charts. Numbers come from the notebook's Volunteering Hours table
       (team totals row) and the Outreach page's "Actual People Outreached" table. */
    impact: {
      intro:
        'Every hour here is a member-hour: when five of us spend two hours at the Children’s Museum, that counts as ten. Altogether, the team logged 1,317 volunteer hours this season, 969 of them at outreach events, and reached 30,557 people.',
      hours: [
        { label: 'Outreach', value: 969 },
        { label: 'Mentoring teams', value: 293.5 },
        { label: 'ECG Robotics events', value: 44 },
        { label: 'FIRST events', value: 10.5 },
      ],
      people: [
        { label: 'Community festivals', value: 25000 },
        { label: 'STEM fairs & expos', value: 2670 },
        { label: 'Children’s Museum (16 visits)', value: 2400 },
        { label: 'Camps & library programs', value: 227 },
        { label: 'ECG events & fundraisers', value: 200 },
        { label: 'Kickoff workshops', value: 60 },
      ],
      peopleNote:
        'Festivals: Korean Festival (10,000), Festival D’Avion (7,500), Greek Festival (4,000), Indian Food Festival (3,000), IAT India Fest (500). STEM fairs: STEAM Expo, Honda STEM Fair, General Greene STEM Fair.',
      source: 'Source: Night Owls 2025–26 engineering notebook.',
    },
    competitions: [
      { title: 'Robot in 5 Weeks', date: '2025-10-11', result: '2nd place · top-four exhibition match' },
      { title: 'Elon Scrimmage', date: '2026-01-03', location: 'Elon, NC', result: '14th · led to our V2 redesign' },
      { title: 'Pinnacle Classical Academy Qualifier', date: '2026-02-07', location: 'Shelby, NC', result: 'Ranked 10th of 20 · playoffs with FTC 731 · Innovate Award' },
      { title: 'Southeast Guilford Qualifier 2', date: '2026-02-15', location: 'Greensboro, NC', result: 'Ranked 1st of 26 · Winning Alliance Captain with FTC 9990 · Inspire Award' },
      { title: 'NC State Championship', date: '2026-02-22', location: 'NC A&T State University, Greensboro', result: 'Control Award 2nd place' },
      // Results from ftcscout.org (team 10195, 2025 season)
    ],
    mentoring: [
      { program: 'FTC', number: '9990', name: 'RoboVikings', focus: 'Programming' },
      { program: 'FTC', number: '24146', name: 'STEMTrons', focus: 'CAD' },
      { program: 'FTC', number: '731', name: 'Wannabee Strange', focus: 'CAD and programming' },
      { program: 'FTC', number: '6183', name: 'Thunderducks', focus: 'Programming' },
      { program: 'FTC', number: '3391', name: 'Grimsley' },
      { program: 'FTC', number: '23461', name: 'Isotech', focus: 'Boston, MA' },
      { program: 'FLL', number: '67741', name: 'Mechanical Masters' },
      { program: 'FLL', number: '6761', name: 'Burning Bricks' },
      { program: 'FLL', number: '9657', name: 'RoboPuggles', focus: 'Greensboro Science Center · 27+ hours' },
    ],
    robot: {
      description:
        'We went through two competition robots this season. V1 put everything into sorting; V2 kept the sorting but made it fast, so we can intake three balls in one go and fire three in quick succession.',
      subsystems: [
        { name: 'Spindexer (V1)', description: 'A rotating indexer with color sensors, synced to the intake, so balls are sorted as they come in.' },
        { name: 'Turret + shooter', description: 'A tracking turret keeps the shooter aimed at the goal, and a kicker feeds sorted balls into it.' },
        { name: 'Autonomous', description: 'Pedro Pathing with localization. V1 ran a far-zone auto; V2 runs a 12-ball autonomous.' },
        { name: 'V2 redesign', description: 'Lighter and smaller, with a CNC-cut drivetrain. Sorting stays out of the way of intake and outtake.' },
      ],
      videosTitle: 'Final robot (V2) in action',
      videos: [
        { src: '/assets/FTC10195/DecodeV2Sorting.mp4', poster: '/assets/FTC10195/DecodeV2Sorting.jpg', caption: 'V2 close-up: sorting balls by color as they come in' },
        { src: '/assets/FTC10195/DecodeV2CameraVision.mp4', poster: '/assets/FTC10195/DecodeV2CameraVision.jpg', caption: 'Camera vision: V2 finds a ball and drives to it on its own' },
        { src: '/assets/FTC10195/DecodeV2Practice1.mp4', poster: '/assets/FTC10195/DecodeV2Practice1.jpg', caption: 'Practice runs before the Pinnacle qualifier (Jan 30)' },
        { src: '/assets/FTC10195/DecodeV2Practice2.mp4', poster: '/assets/FTC10195/DecodeV2Practice2.jpg', caption: 'Intaking and shooting on the practice field (Jan 27)' },
      ],
      photosTitle: 'Final robot (V2)',
      photos: [
        { src: G + 'states-robot-field.jpg', caption: 'V2 on the field at the NC State Championship' },
        { src: G + 'qual-robot.jpg', caption: 'V2 lined up for a match at a qualifier' },
        { src: G + 'states-match.jpg', caption: 'Mid-match at States' },
      ],
      earlierTitle: 'Earlier versions',
      earlierPhotos: [
        { src: G + 'scrimmage-robot.jpg', caption: 'V1 at the Elon scrimmage, before the rebuild' },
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
      ['Pinnacle Classical Academy Qualifier', 'Innovate Award Winner'],
      ['Southeast Guilford Qualifier 2', 'Inspire Award Winner'],
      ['Southeast Guilford Qualifier 2', 'Winning Alliance Captain'],
      ['NC State Championship', 'Control Award 2nd Place'],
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
      description:
        'SOAR scored samples in the high basket and specimens on the high chamber with one arm that does both intaking and scoring. Camera vision let it find and grab samples in the submersible on its own, and a grappling-hook climb finished the match with a level 2 ascent.',
      subsystems: [
        { name: 'Arm + claw', media: { img: '/assets/FTC10195/Arm1.jpg' }, description: 'A belt-driven aluminum arm on two servos rotates past 180° to pick up in front and score behind. A linkage-driven extendo reaches into the submersible, and a light 3D-printed claw with two degrees of freedom grabs samples in any orientation.' },
        { name: 'Vertical slides', media: { video: '/assets/FTC10195/SlidesVideo.mp4' }, description: 'Dual SAR 230 slides on two 435 RPM motors with UHMWPE cord. They lift the whole arm, so the same arm that intakes also reaches the high basket and high chamber.' },
        { name: 'Grappling-hook climb', media: { video: '/assets/FTC10195/ClimbVideo.mp4' }, description: 'Our slide climb kept jamming, until a teammate asked "what if our robot became batman?" Two servos hook onto the bar and two 89 RPM motors reel the robot up: a level 2 ascent in about 5–6 seconds.' },
        { name: 'Defense lock', media: { img: '/assets/FTC10195/Defense1.png' }, description: 'After States we added PID position locking and a servo "foot" that presses a brake pad into the floor, so other robots can’t push us off a scoring spot.' },
      ],
      programming: [
        { name: 'Camera vision', media: { img: '/assets/FTC10195/Camera1.png' }, description: 'A webcam finds samples with color blob detection, picks the one closest to center, drives to it with a PID controller, and turns the claw to match the sample’s angle.' },
        { name: 'Six-sample auto · 96 pts', media: { img: '/assets/FTC10195/Auto1.png' }, link: 'https://www.youtube.com/shorts/R2aEgA65bRc', description: 'Before the match, the driver picks two submersible samples with the gamepad for the robot to grab in cycles 5 and 6. #1 OPR in NC, 98th percentile worldwide.' },
        { name: 'Five-specimen auto · 103 pts', link: 'https://www.youtube.com/watch?v=b8_jd_vLNhU', description: 'We switched from pushing samples to carrying them to the human player with the arm, which got us from four specimens to five with time left to park.' },
        { name: 'TeleOp · 14 samples + climb', link: 'https://www.youtube.com/watch?v=AqtvNAsqsFQ', description: 'Camera vision and an extended-arm basket score took our best TeleOp from 8 samples to 14: 223 points with auto. On the specimen side, 8 specimens + 1 sample + climb scores 206.' },
      ],
      photos: [
        { src: '/assets/FTC10195/SOAR.png', caption: 'SOAR, our INTO THE DEEP robot', contain: true },
        { src: '/assets/Blog/10195/CPE4.JPG', caption: 'SOAR on the field at the Carolina Premier Event' },
      ],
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
];

export default seasons;
