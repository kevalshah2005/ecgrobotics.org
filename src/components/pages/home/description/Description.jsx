import React from 'react'
import './Description.css'
import overviewImage from '/assets/731_2019bot.webp'
import ftcImage from '/assets/731_2023bot-1000.webp'
import frcImage from '/assets/1533_2023bot.webp'
import TeamRoster from '../../../teamRow/TeamRow'
import { FTC_TEAMS, FRC_TEAMS } from '../../../teamRow/teams'

// Everything below the video, on one column (.ecg-shell) split in two from 1024px:
// a left column that carries the headings and photos, and a wide right
// column where every paragraph and team list starts on the same vertical line.
// Reveal order follows reading order: hairline, heading, paragraph, then the
// photo opens while the team rows line up beside it.
function Description() {
  return (
    <div className='description-container ecg-shell'>
      <section className='home-overview home-grid'>
        <div className='home-text ecg-prose' data-aos="fade-up">
          <p className='ecg-lead'>ECG Robotics is a student-led, non-profit robotics club based in Greensboro, NC. Our teams compete in the FIRST Tech Challenge and FIRST Robotics Competition and welcome students from all over the Greater Triad Region.</p>
          <p>We inspire students locally, nationally, and internationally to learn about STEM through our award-winning outreach initiatives.</p>
        </div>
        <figure className='home-figure' data-aos="ecg-plate" data-aos-duration="800" data-aos-delay="100">
          <img src={overviewImage} alt='' loading='lazy' decoding='async' width='1999' height='1500' />
        </figure>
      </section>

      {/* data-aos="ecg-line" has no AOS styles: it only times the hairline draw (.ecg-rule) */}
      <section className='home-program home-grid ecg-section ecg-rule' data-aos="ecg-line">
        <h2 className='home-head ecg-section-title' data-aos="fade-up">FIRST Tech Challenge</h2>
        <div className='home-text ecg-prose' data-aos="fade-up" data-aos-delay="100">
          <p>FIRST Tech Challenge (FTC) is a robotics competition for middle and high school students, where teams design, build, and program robots to complete an annual challenge. Using engineering, coding, and teamwork, students develop problem-solving skills while applying real-world STEM concepts. FTC also encourages outreach, with teams mentoring younger students and promoting STEM in their communities.
          </p>
        </div>
        <figure className='home-figure' data-aos="ecg-plate" data-aos-duration="800">
          <img src={ftcImage} alt='' loading='lazy' decoding='async' width='1000' height='496' />
        </figure>
        <div className='home-teams'>
          <h3 className='home-roster-title' data-aos="fade-up">Check out our teams here!</h3>
          <TeamRoster teams={FTC_TEAMS} />
        </div>
      </section>

      <section className='home-program home-grid ecg-section ecg-rule' data-aos="ecg-line">
        <h2 className='home-head ecg-section-title' data-aos="fade-up">FIRST Robotics Competition</h2>
        <div className='home-text ecg-prose' data-aos="fade-up" data-aos-delay="100">
          <p> FIRST Robotics Competition (FRC) is a high school robotics program where teams build large, industrial-style robots to compete in a new global challenge each year. Combining advanced engineering, programming, and strategy, FRC pushes students to collaborate, innovate, and solve complex problems under time constraints. Teams also engage in outreach, community impact, and STEM advocacy as core parts of the experience.
          </p>
        </div>
        <figure className='home-figure' data-aos="ecg-plate" data-aos-duration="800">
          <img src={frcImage} alt='' loading='lazy' decoding='async' width='1845' height='1038' />
        </figure>
        <div className='home-teams'>
          <h3 className='home-roster-title' data-aos="fade-up">Check out our team here!</h3>
          <TeamRoster teams={FRC_TEAMS} />
        </div>
      </section>
    </div>
  )
}

export default Description
