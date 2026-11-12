import React from 'react'
import './AboutDescription.css'
import Gallery from '../../../gallery/Gallery'
import teampic_1533_2022 from '/assets/1533_2022teampic.webp'
import teampic_1533_2023 from '/assets/1533_2023teampic.webp'
import teampic_1533_states_2024 from '/assets/1533_2024statesteam.webp'
import working_5795 from '/assets/5795_working.webp'
import bot_731_2024 from '/assets/731_2024bot.webp'
import teampic_731_2019 from '/assets/731_2019teampic.webp'
import climb_1533_2018 from '/assets/1533_2018climb.webp'
import teampic_1533_2018 from '/assets/1533_2018teampic.webp'
import working_6183 from '/assets/6183_working.webp'
import teampic_10195_2025 from '/assets/10195_2025teampic.webp'
import 'aos/dist/aos.css'

// Fisher-Yates shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function AboutDescription() {
  var galleryImagesLeft = [
    teampic_1533_2022,
    teampic_1533_2023,
    working_5795,
    bot_731_2024,
    teampic_731_2019,
  ];

  var galleryImagesRight = [
    climb_1533_2018,
    teampic_1533_2018,
    working_6183,
    teampic_1533_states_2024,
    teampic_10195_2025,
  ];

  // Randomize order of images
  shuffle(galleryImagesLeft);
  shuffle(galleryImagesRight);

  return (
    <div>
      <div className="about-us-container">
        {/* Photo band. The h1 and h2 stay direct children: index.css keeps
            ".about-us-header-container > h2" in the body typeface by that selector. */}
        <div className="about-us-header-container">
          <h1 className="ecg-mask"><span>About ECG Robotics</span></h1>
          <h2 className="ecg-enter" style={{ '--ecg-i': 1 }}>More about the club and its history</h2>
        </div>

        <div className="about-us-description-container ecg-shell">
          <div className="about-us-gallery ecg-enter" style={{ '--ecg-i': 2 }}>
            <Gallery 
              images={galleryImagesLeft}
              left={true}
              width = {window.innerWidth * 0.3}
              height = {window.innerWidth * 0.3 * 0.625}
            />
          </div>

          {/* Opening paragraph: sits in the same text column as the sections below */}
          <div className="about-us-intro ecg-prose" data-aos="fade-up">
            <p className="ecg-lead">ECG Robotics is a student-led club in Greensboro, NC made up of five FIRST Robotics teams, working together each season to not only build robots, but also share our love of robotics and STEM with kids and adults in our community.</p>
          </div>

          {/* Heading hangs in the left column, text in the right (one column on small screens).
              ecg-stagger: the rule draws, then the heading and the text rise one after the other. */}
          <section className="ecg-section ecg-section--hang ecg-rule" data-aos="ecg-stagger">
            <h2 className="ecg-section-title">What is FIRST?</h2>
            <div className="ecg-prose">
              <p>FIRST (For Inspiration and Recognition of Science and Technology​) is a global non-profit organization that promotes science, technology, engineering, and math education through youth-oriented robotics competitions.</p>
              <p>ECG Robotics fields teams that compete in two FIRST programs: FIRST Tech Challenge (FTC) and FIRST Robotics Competition (FRC).</p>
            </div>
          </section>

          <div className="about-us-gallery about-us-gallery--mid" data-aos="fade-up">
            <Gallery 
              images={galleryImagesRight}
              left={false}
              width = {window.innerWidth * 0.3}
              height = {window.innerWidth * 0.3 * 0.625}
            />
          </div>

          <section className="ecg-section ecg-section--hang ecg-rule" data-aos="ecg-stagger">
            <h2 className="ecg-section-title">Our History</h2>
            <div className="ecg-prose">
              <p>ECG Robotics was formed in 2004 and started out with a single team – FRC Team 1533 Triple Strange. As the club grew, it added FTC Team 731 Wannabee Strange in 2007.</p>
              <p>Over the next decade, ECG Robotics continued to expand, adding additional FTC teams in 2011 (FTC 5795 Back to the Drawing Board), 2012 (FTC 6183 Thunderducks), and 2015 (FTC 10195 Night Owls). Together with their adult mentors, all five teams have worked to inspire students across Guilford County, build capable, award-winning robots, and spread a love of robotics and STEM throughout their community.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AboutDescription
