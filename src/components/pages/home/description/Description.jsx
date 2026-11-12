import React from 'react'
import './Description.css'
import overviewImage from '/assets/731_2019bot.webp'
import ftcImage from '/assets/731_2023bot.webp'
import frcImage from '/assets/1533_2023bot.webp'
import TeamRow, { TeamRoster } from '../../../teamRow/TeamRow'
import logo731 from '/assets/logo731.webp'
import logo5795 from '/assets/logo5795.webp'
import logo6183 from '/assets/logo6183.webp'
import logo10195 from '/assets/logo10195.webp'
import logo1533 from '/assets/logo1533.webp'
import "aos/dist/aos.css";

// Everything below the video, on one column (.ecg-shell) split in two from 1024px:
// a narrow left margin that carries the headings and photos, and a wide right
// column where every paragraph and team list starts on the same vertical line.
// Reveal order follows reading order: hairline, heading, paragraph, then the
// photo opens while the team rows line up beside it.
function Description() {
  return (
    <div className='description-container ecg-shell'>
      <section className='home-overview home-grid'>
        <div className='home-text ecg-prose' data-aos="fade-up">
          <p className='ecg-lead'>ECG Robotics is a student-led, non-profit robotics club based in Greensboro, NC. Our teams compete in the FIRST Tech Challenge and FIRST Robotics Competition and welcome students from all over Guilford County.</p>
          <p>We inspire students locally, nationally, and internationally to learn about STEM through our award-winning outreach initiatives.</p>
        </div>
        <figure className='home-figure' data-aos="ecg-plate" data-aos-duration="800" data-aos-delay="100">
          <img src={overviewImage} alt='' width='1999' height='1500' />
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
          <img src={ftcImage} alt='' width='4096' height='2033' />
        </figure>
        <div className='home-teams'>
          <h3 className='home-roster-title' data-aos="fade-up">Check out our teams here!</h3>
          <TeamRoster>
            <TeamRow src={logo731} number='731' title='Wannabee Strange' path='/ftc731' />
            <TeamRow src={logo5795} number='5795' title='Back to the Drawing Board' path='/ftc5795' />
            <TeamRow src={logo6183} number='6183' title='Triple Paradox' path='/ftc6183' />
            <TeamRow src={logo10195} number='10195' title='Night Owls' path='/ftc10195' />
          </TeamRoster>
        </div>
      </section>

      <section className='home-program home-grid ecg-section ecg-rule' data-aos="ecg-line">
        <h2 className='home-head ecg-section-title' data-aos="fade-up">FIRST Robotics Competition</h2>
        <div className='home-text ecg-prose' data-aos="fade-up" data-aos-delay="100">
          <p> FIRST Robotics Competition (FRC) is a high school robotics program where teams build large, industrial-style robots to compete in a new global challenge each year. Combining advanced engineering, programming, and strategy, FRC pushes students to collaborate, innovate, and solve complex problems under time constraints. Teams also engage in outreach, community impact, and STEM advocacy as core parts of the experience.
          </p>
        </div>
        <figure className='home-figure' data-aos="ecg-plate" data-aos-duration="800">
          <img src={frcImage} alt='' width='1845' height='1038' />
        </figure>
        <div className='home-teams'>
          <h3 className='home-roster-title' data-aos="fade-up">Check out our team here!</h3>
          <TeamRoster>
            <TeamRow src={logo1533} number='1533' title='Triple Strange' path='/frc1533' accent='var(--light-blue)' />
          </TeamRoster>
        </div>
      </section>
    </div>
  )
}

export default Description
