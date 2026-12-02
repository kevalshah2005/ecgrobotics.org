import React, { Component, lazy, Suspense } from 'react'
import "aos/dist/aos.css";
import Navbar from './components/navbar/Navbar'
import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Home from './components/pages/home/Home'
import About from './components/pages/about/About';
import Footer from './components/footer/Footer';
import Contact from './components/pages/contact/Contact';
import Join from './components/pages/join/Join';
import Teams from './components/pages/teams/Teams';
import './components/pages/teamPages/teamPage731/TeamPage731.css';
import './components/pages/teamPages/teamPage5795/TeamPage5795.css';
import './components/pages/teamPages/teamPage6183/TeamPage6183.css';
import './components/pages/teamPages/teamPage6183/DECODE6183/DecodePage6183.css';
import './components/pages/teamPages/teamPage10195/TeamPage10195.css';
import './components/pages/teamPages/teamPage10195/INTOTHEDEEP10195/IntoTheDeepPage10195.css';
import './components/pages/teamPages/teamPage10195/DECODE10195/DecodePage10195.css';
import './components/pages/teamPages/teamPage1533/TeamPage1533.css';

import { useEffect } from "react";
import Sponsors from './components/pages/sponsors/Sponsors';


import Blog from './components/pages/blog/Blog';
import Article1 from './components/pages/blog/Blogs/10195_091125_NightOwlsCompeteAtTheCarolinaPremierEvent/Article.jsx';
import Article2 from './components/pages/blog/Blogs/ECGR_091925FTCSeasonStartsKickOffAndMore/Article.jsx';
import Article3 from './components/pages/blog/Blogs/ECGR_102425RobotInFiveWeeksScrimmage/Article.jsx';

import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from "@vercel/analytics/react";

import AOS from "aos";

// The team pages load on demand (FTC 6183 alone brings three.js and a 24 MB model). Their stylesheets are
// imported above, in the original order, so the cascade stays exactly as it was.
const TeamPage731 = lazy(() => import('./components/pages/teamPages/teamPage731/TeamPage731'));
const TeamPage5795 = lazy(() => import('./components/pages/teamPages/teamPage5795/TeamPage5795'));
const TeamPage6183 = lazy(() => import('./components/pages/teamPages/teamPage6183/TeamPage6183'));
const TeamPage10195 = lazy(() => import('./components/pages/teamPages/teamPage10195/TeamPage10195'));
const TeamPage1533 = lazy(() => import('./components/pages/teamPages/teamPage1533/TeamPage1533'));

// Shown when a page cannot be drawn, most likely because its chunk is gone after a deploy and the one
// automatic reload (main.jsx) did not help. Page's key remounts this, so other pages still open.
class PageError extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="ecg-shell ecg-section ecg-prose" role="alert">
        <p className="ecg-lead">This page could not be loaded. <a href="">Reload the page</a> to try again.</p>
      </div>
    );
  }
}

// For some reason it doesn't automatically scroll to top when switching pages, so this is needed
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// The five team pages are designed by their own teams and keep their own look
const BESPOKE = /^\/(ftc(731|5795|6183|10195)|frc1533)\b/i;

// Wraps the routed page. The key remounts it on navigation, which replays the
// opacity-only page fade. Keep <main> unpositioned with no transform or filter:
// the home hero and two team pages hang fixed/absolute backgrounds off the viewport.
function Page({ children }) {
  const { pathname } = useLocation();

  return (
    <main key={pathname} className={`ecg-page ${BESPOKE.test(pathname) ? 'ecg-page--bespoke' : 'ecg-page--std'}`}>
      {children}
    </main>
  );
}

function App() {
  // Initialize AOS. It is the one scroll trigger for every reveal on the site,
  // including the ecg-* names styled in index.css. Durations only exist in 50ms steps.
  useEffect(() => {
    AOS.init({ duration: 550, easing: 'ease-out-quart', offset: 60, once: true });
    // Offsets shift when the web fonts swap in
    document.fonts?.ready.then(() => AOS.refresh());
  }, []);

  return (
    <>
      <Router future={{ v7_startTransition: true }}>
        <ScrollToTop />
        <Navbar />
        <Suspense fallback={<main className="ecg-page" style={{ minHeight: '100vh' }} />}>
        <Page>
        <PageError>
        <Routes>
          <Route path='/' exact element={<Home />} />
          <Route path='/about' exact element={<About />} />
          <Route path='/sponsors' exact element = {<Sponsors />} />
          <Route path='/contact' exact element= {<Contact />} />
          <Route path='/join' exact element={<Join />} />
          <Route path="/join-ecg-robotics" element={<Navigate to="/join" replace />} />
          <Route path='/blog' exact element={<Blog />} />
          <Route path='/teams' exact element={<Teams />} />
          <Route path='/ftc731' exact element={<TeamPage731 />} />
          <Route path='/ftc5795' exact element={<TeamPage5795 />} />
          <Route path='/ftc6183' exact element={<TeamPage6183 />} />
          <Route path='/ftc10195' exact element={<TeamPage10195 />} />
          <Route path='/frc1533' exact element={<TeamPage1533 />} />
         
         {/* BLOG ARTICLES HERE*/}
         <Route path='/blog/Night-Owls-Compete-At-The-Carolina-Premier-Event' exact element={<Article1 />} />
          <Route path='/blog/FTC-Season-Starts-Kickoff-And-More' exact element={<Article2/>} />
        <Route path='/blog/Robot-In-Five-Weeks-Scrimmage' exact element={<Article3/>} />

        </Routes>
        </PageError>
        </Page>
        <Footer />
        </Suspense>
      </Router>
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default App;