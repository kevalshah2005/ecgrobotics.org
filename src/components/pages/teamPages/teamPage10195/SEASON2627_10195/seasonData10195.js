/*
 * ─────────────────────────────────────────────────────────────
 *  NIGHT OWLS 10195 — 2026-2027 SEASON DATA
 *  Everything shown on the new season page lives in this file.
 *  Edit here; you shouldn't need to touch the JSX.
 * ─────────────────────────────────────────────────────────────
 */

export const season = {
  name: 'BIOBUZZ',
  shortName: 'BIOBUZZ',
  tagline: 'FIRST CANOPY · 2026–2027 · presented by RTX',
  dates: 'September 2026 - Present',
  teamPhoto: '/assets/FTC10195/TeamBiobuzzKickoff.jpg',
  teamPhotoCaption: 'The 2026–27 Night Owls at BIOBUZZ kickoff',
  // Shown in the season overview (the kickoff photo is already at the top of the page)
  seasonPhoto: '/assets/FTC10195/GreekFest2026Team.jpg',
  seasonPhotoCaption: 'Night Owls at the Greensboro Greek Festival, September 2026',
  // Optional: drop a season logo in /public/assets/FTC10195/ and put the path here,
  // e.g. '/assets/FTC10195/BiobuzzLogo.webp'. Leave null to show a text tile.
  logo: '/assets/FTC10195/BiobuzzLogo.png', // official FIRST BIOBUZZ logo (firstinspires.org season brand downloads)
};

/*
 * TEAM MEMBERS (2026-27 roster)
 * Set rookie: true to show the ✨ROOKIE✨ badge.
 * group: 'leadership' | 'member' (leadership cards are shown first, highlighted)
 */
export const teamMembers = [
  { name: 'Samarth Vejju', roles: ['🌟 Captain', '💻 Programming', '🌐 Website Programming'], group: 'leadership' },
  { name: 'Aryan Khowala', roles: ['🌟 Co-Captain', '🛠️ Mechanical', '🔩 Fabrication'], group: 'leadership' },
  { name: 'Hashini Karthik', roles: ['🌟 Secretary', '💻 Programming', '📷 Marketing'], group: 'leadership' },
  { name: 'JoJo Sekyema', roles: ['⭐ Lead Programming', '💻 Programming'], group: 'leadership', rookie: true },
  { name: 'Atharva Gupta', roles: ['⭐ Lead Outreach', '🛠️ Mechanical'], group: 'leadership' },
  { name: 'Jessie Stinson', roles: ['⭐ Lead Marketing'], group: 'leadership' },
  { name: 'Shanmukh Malyala', roles: ['🛠️ Mechanical', '🔩 Fabrication'], group: 'member' },
  { name: 'Ishanvi Golla', roles: ['💻 Programming', '📷 Marketing', '🎨 Graphic Design'], group: 'member' },
  { name: 'Samit Sinha', roles: ['🛠️ Mechanical', '🔩 Fabrication'], group: 'member' },
  { name: 'Gunjan Verma', roles: ['💻 Programming', '🌐 Website Programming'], group: 'member' },
  { name: 'Namita Chaudhary', roles: ['🛠️ Mechanical'], group: 'member' },
  { name: 'Ved Jha', roles: ['🛠️ Mechanical'], group: 'member' },
  { name: 'Lakshya Khowala', roles: ['💻 Programming'], group: 'member', rookie: true },
  { name: 'Ian Zheng', roles: ['📷 Marketing', '🌎 Americas', '🎬 Media'], group: 'member', rookie: true },
  { name: 'Jayitri', roles: ['💻 Programming'], group: 'member', rookie: true },
  { name: 'Josh', roles: ['🌏 Asia', '📷 Marketing', '🎬 Media'], group: 'member', rookie: true },
];

/*
 * OUTREACH EVENTS
 * Each event shows as a dropdown card. `dates` is a list of ISO dates (YYYY-MM-DD),
 * so recurring visits (like the Children's Museum) go in one card.
 * Optional fields: time, location, reach (e.g. '500+ people'), image (import path), details (list of bullet points).
 */
export const outreachEvents = [
  {
    title: 'Greensboro Greek Festival',
    dates: ['2026-09-27'], // TODO: confirm exact festival date (this is the Instagram post date)
    category: 'Fundraiser',
    image: '/assets/FTC10195/GreekFest1.jpg',
    summary: 'Ran a booth at the Greensboro Greek Festival, introducing the community to STEM and raising money for our upcoming international outreach projects.',
    details: [],
  },
  {
    title: 'Kids Ahead',
    dates: ['2026-11-02'],
    time: '3:00 - 4:00 PM',
    category: 'STEM Program',
    summary: 'Ran a hands-on robotics session with Kids Ahead to introduce young students to STEM and FIRST.',
    details: [
      // TODO: add specifics (how many kids, what activity, etc.)
    ],
  },
  {
    title: "Miriam P. Brenner Children's Museum",
    dates: ['2026-11-08', '2026-11-15', '2026-11-22'],
    category: 'Community',
    image: '/assets/FTC10195/ChildrensMuseum2.jpg',
    summary: "Weekly visits to the Children's Museum, where kids got hands-on time with our robots and learned about FIRST.",
    details: [
      // TODO: add reach numbers / activities
    ],
  },
  {
    title: 'Light Up the Night',
    dates: ['2026-11-21'],
    category: 'Community',
    summary: 'Showcased our robots at Light Up the Night and talked with families about ECG Robotics and STEM.',
    details: [
      // TODO: add specifics
    ],
  },
];

/*
 * COMPETITIONS
 * status is computed automatically from the date (upcoming vs. completed).
 * Add `result` after the event (e.g. 'Inspire Award 2nd Place').
 */
export const competitions = [
  {
    title: 'NC State Championship Qualifier',
    date: '2027-01-24',
    location: '', // TODO: add location
    result: '',
  },
  {
    title: 'NC State Championship Qualifier',
    date: '2027-02-06',
    location: '', // TODO: add location
    result: '',
  },
];

/*
 * ROBOT CAD
 * When the CAD is done, fill in ONE of these:
 *   onshapeUrl: a public Onshape document link (Share → Public → copy link).
 *               It will be embedded as an interactive viewer.
 *   modelFile:  a .glb file placed in /public/assets/FTC10195/, e.g. '/assets/FTC10195/Robot2027.glb'
 *               (Onshape: right-click part studio/assembly → Export → GLTF/GLB). Rendered in 3D with orbit controls.
 *   image:      a render/screenshot as a fallback or preview.
 */
export const robot = {
  name: '', // TODO: robot name
  description: '',
  onshapeUrl: '',
  modelFile: '',
  image: '',
  subsystems: [
    // { name: 'Intake', description: '...' },
  ],
};
