import React from 'react'
import './Teams.css'
import TeamRoster from '../../teamRow/TeamRow'
import { FTC_TEAMS, FRC_TEAMS } from '../../teamRow/teams'

// One team sheet: the page title, then each FIRST program with its teams listed as rows.
// On wide screens the program name hangs in the left column and the rows sit in the right.
function Teams() {
    return (
        <div className='teams-container ecg-shell'>
            <header className='ecg-pagehead'>
                <h1 className='ecg-pagehead-title ecg-mask'><span>Our Teams</span></h1>
            </header>

            <section className='teams-section ecg-section ecg-section--hang' data-aos="ecg-stagger">
                <h2 className='ecg-section-title'>FIRST Tech Challenge</h2>
                <TeamRoster teams={FTC_TEAMS} />
            </section>

            <section className='teams-section teams-section--frc ecg-section ecg-section--hang ecg-rule' data-aos="ecg-stagger">
                <h2 className='ecg-section-title'>FIRST Robotics Competition</h2>
                <TeamRoster teams={FRC_TEAMS} />
            </section>
        </div>
    )
}

export default Teams
