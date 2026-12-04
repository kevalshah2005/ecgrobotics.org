import React from 'react';
import './DecodePage10195.css';
import OutreachAccordion10195 from '../shared10195/OutreachAccordion10195';
import museum from '/assets/FTC10195/ChildrensMuseum2.jpg';
import greene from '/assets/FTC10195/GeneralGreene1.jpg';
import foodFest from '/assets/FTC10195/FoodFest1.jpg';
import koreanFest from '/assets/FTC10195/KoreanFest1.jpg';
import honda from '/assets/FTC10195/Honda1.jpg';
import highPoint from '/assets/FTC10195/HighPoint1.jpg';
import UNCG from '/assets/FTC10195/UNCG1.jpg';
import YMCA from '/assets/FTC10195/YMCA1.jpg';
import thailand from '/assets/FTC10195/Thailand1.jpg';

export const events = [
  {
    title: "Miriam P. Brenner Children's Museum",
    dates: ['2025-03-16', '2025-03-29', '2025-04-18', '2025-05-29', '2025-06-15', '2025-06-22', '2025-09-21', '2025-10-19', '2025-11-01', '2025-11-30'],
    images: ['/assets/FTC10195/gallery/childrens-museum-1.jpg', '/assets/FTC10195/gallery/childrens-museum-2.jpg'],
    category: 'Community',
    image: museum,
    reach: '2000+ people · 10+ visits',
    details: [
      'Attended Bricksboro, a large LEGO event in Greensboro, where we spread information about FIRST',
      'We encouraged kids to take an interest in STEM by providing a hands-on experience',
    ],
  },
  {
    title: 'General Greene STEM Fair',
    dates: ['2025-03-04'],
    images: ['/assets/FTC10195/gallery/general-greene.jpg'],
    category: 'Schools',
    image: greene,
    reach: '400+ students and parents',
    details: [
      'Participated in General Greene’s STEM Fair, where we introduced elementary students to robotics through fun, hands-on activities',
      'Sparked curiosity in STEM and FIRST programs',
    ],
  },
  {
    title: 'Triad Hindu Temple Food & Cultural Festival',
    dates: ['2025-04-12'],
    images: ['/assets/FTC10195/gallery/indian-food-fest.jpg'],
    category: 'Community',
    image: foodFest,
    reach: '1000+ people',
    details: [
      'Attended at a local Hindu temple, where we set up a stall showcasing our catapult bot and allowed them to play robot cornhole',
      'While we were there we gave them some insights about ECG Robotics and what we do as an organization',
    ],
  },
  {
    title: 'Greensboro Korean Festival',
    dates: ['2025-04-26'],
    images: ['/assets/FTC10195/gallery/korean-fest.jpg'],
    category: 'Community',
    image: koreanFest,
    reach: '10,000+ attendees',
    details: [
      'Attended the Korean Festival to engage with the community and promote STEM education',
      'Showcased our robots and shared information about FIRST with families and students of all ages',
    ],
  },
  {
    title: 'Honda STEM Fair',
    images: ['/assets/FTC10195/gallery/honda-stem-fest.jpg'],
    category: 'Industry',
    image: honda,
    reach: '500+ attendees',
    details: [
      'Showcased our robots at the Honda STEM Fair to inspire interest in engineering and technology',
      'Connected with families and young learners, emphasizing the value of STEM and FIRST',
    ],
  },
  {
    title: 'High Point Public Library STEM Club',
    dates: ['2025-06-03', '2025-06-10'],
    images: ['/assets/FTC10195/gallery/ottobots-hp-library.jpg'],
    category: 'Camps & Clubs',
    image: highPoint,
    details: [
      'Hosted Ottobots, an activity where kids get to build, drive, and customize an FTC bot.',
      'Kids learned basic mechanical concepts and, more importantly, got to have a hands on experience building a bot',
      'Worked with the library one day for two weeks for two months',
    ],
  },
  {
    title: 'UNCG Summer Dream Camp',
    images: ['/assets/FTC10195/gallery/ottobots-uncg.jpg'],
    category: 'Camps & Clubs',
    image: UNCG,
    details: [
      'Presented basic robotics concepts and what the different pieces of hardware do',
      'After presenting we demonstrated our competition robot',
      'After demonstrating we allowed the kids to use our outreach bot and play Robot Soccer',
    ],
  },
  {
    title: 'YMCA Summer Camp Genius Lab Week',
    images: ['/assets/FTC10195/gallery/ottobots-ymca.jpg'],
    category: 'Camps & Clubs',
    image: YMCA,
    details: [
      'Hosted Ottobots, an activity where kids get to build, drive, and customize an FTC bot.',
      'Kids learned basic mechanical concepts and, more importantly, got to have a hands on experience building a bot',
      "Worked with the Alexander Spears YMCA during their Summer camp's STEM themed Genius Lab Week.",
    ],
  },
  {
    title: 'CAD Camp at Samut Sakhon Burana School in Thailand',
    images: ['/assets/FTC10195/gallery/thailand.jpg'],
    category: 'International',
    image: thailand,
    reach: '30 students',
    details: [
      'Hosted an in-depth Onshape tutorial, showcasing real-world applications of CAD',
      'Introduced FIRST and mechanical concepts to 30 students',
      'Expanded multilingual curriculum to serve learners across language barriers',
      'Part of the Five Rings Initiative',
    ],
  },
  // ── Added from the team Media drive (2025-26). TODO: add summaries/reach for these ──
  {
    title: 'Greensboro Greek Festival',
    category: 'Fundraiser',
    image: '/assets/FTC10195/gallery/greek-fest-2025.jpg',
    details: [],
  },
  {
    title: 'Aviation Fest',
    category: 'Community',
    image: '/assets/FTC10195/gallery/aviation-fest.jpg',
    details: [],
  },
  {
    title: 'ECG Club Carnival',
    category: 'Community',
    image: '/assets/FTC10195/gallery/club-carnival.jpg',
    details: [],
  },
  {
    title: 'IAT Diwali Festival',
    category: 'Community',
    image: '/assets/FTC10195/gallery/diwali.jpg',
    details: [],
  },
  {
    title: 'IAT India Fest',
    category: 'Community',
    image: '/assets/FTC10195/gallery/india-fest.jpg',
    details: [],
  },
  {
    title: 'Oak Ridge Light Up the Night',
    category: 'Community',
    image: '/assets/FTC10195/gallery/light-up-the-night.jpg',
    details: [],
  },
  {
    title: 'Oak Ridge Cub Scouts',
    category: 'Schools',
    image: '/assets/FTC10195/gallery/cub-scouts.jpg',
    details: [],
  },
  {
    title: 'Roborama',
    category: 'Community',
    image: '/assets/FTC10195/gallery/roborama.jpg',
    details: [],
  },
  {
    title: 'STEAM Expo Charlotte',
    category: 'Community',
    image: '/assets/FTC10195/gallery/steam-expo.jpg',
    details: [],
  },
  {
    title: 'Ottobots at Canterbury School',
    dates: ['2026-02-12'],
    category: 'Camps & Clubs',
    image: '/assets/FTC10195/gallery/ottobots-canterbury.jpg',
    details: ['Hosted Ottobots, an activity where kids get to build, drive, and customize an FTC bot.'],
  },
  {
    title: 'Ottobots at the Central Library',
    dates: ['2026-03-08'],
    category: 'Camps & Clubs',
    image: '/assets/FTC10195/gallery/ottobots-central-library.jpg',
    details: ['Hosted Ottobots, an activity where kids get to build, drive, and customize an FTC bot.'],
  },
  {
    title: 'YMCA Winter Break Ottobots',
    category: 'Camps & Clubs',
    images: ['/assets/FTC10195/gallery/ottobots-ymca-winter.jpg', '/assets/FTC10195/gallery/ottobots-main.jpg'],
    details: ['Hosted Ottobots, an activity where kids get to build, drive, and customize an FTC bot.'],
  },
  {
    title: 'Robot Demo with Team 5795',
    dates: ['2026-02-28'],
    category: 'Community',
    image: '/assets/FTC10195/gallery/demo-5795.jpg',
    details: [],
  },
  {
    title: 'Five Rings: Online CAD Lessons for India',
    category: 'International',
    image: '/assets/FTC10195/gallery/india-online.jpg',
    details: ['Part of the Five Rings Initiative'],
  },
  {
    title: 'Icehouse Fundraiser',
    category: 'Fundraiser',
    image: '/assets/FTC10195/gallery/icehouse.jpg',
    details: [],
  },
];

const Outreach10195 = () => (
  <div style={{ marginTop: '2rem' }}>
    <OutreachAccordion10195 events={events} />
  </div>
);

export default Outreach10195;
