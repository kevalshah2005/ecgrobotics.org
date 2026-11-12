import React from 'react'
import './Teams.css'
import TeamRow, { TeamRoster } from '../../teamRow/TeamRow'
import logo731 from '/assets/logo731.webp'
import logo5795 from '/assets/logo5795.webp'
import logo6183 from '/assets/logo6183.webp'
import logo10195 from '/assets/logo10195.webp'
import logo1533 from '/assets/logo1533.webp'

// One team sheet: the page title, then each FIRST program with its teams listed as rows.
// On wide screens the program name hangs in the left column and the rows sit in the right.
function Teams() {
    return (
        <div className='teams-container ecg-shell'>
            <header className='ecg-pagehead'>
                <h1 className='ecg-pagehead-title ecg-mask'><span>Our Teams</span></h1>
            </header>

            <div className='teams-sheet'>
                <section className='teams-section ecg-section ecg-section--hang' data-aos="ecg-stagger">
                    <h2 className='ecg-section-title'>FIRST Tech Challenge</h2>
                    <TeamRoster>
                        <TeamRow
                            src={logo731}
                            title='Wannabee Strange'
                            number='731'
                            path='/ftc731'
                        />
                        <TeamRow
                            src={logo5795}
                            title='Back to the Drawing Board'
                            number='5795'
                            path='/ftc5795'
                        />
                        <TeamRow
                            src={logo6183}
                            title='Triple Paradox'
                            number='6183'
                            path='/ftc6183'
                        />
                        <TeamRow
                            src={logo10195}
                            title='Night Owls'
                            number='10195'
                            path='/ftc10195'
                        />
                    </TeamRoster>
                </section>

                <section className='teams-section teams-section--frc ecg-section ecg-section--hang ecg-rule' data-aos="ecg-stagger">
                    <h2 className='ecg-section-title'>FIRST Robotics Competition</h2>
                    <TeamRoster>
                        <TeamRow
                            src={logo1533}
                            title='Triple Strange'
                            number='1533'
                            path='/frc1533'
                            accent='var(--light-blue)'
                        />
                    </TeamRoster>
                </section>
            </div>
        </div>
    )
}

export default Teams
