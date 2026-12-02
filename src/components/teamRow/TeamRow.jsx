import { Link } from 'react-router-dom';
import './TeamRow.css';

// A list of teams (see teams.js), one per row, separated by hairlines. The whole row is the link.
// The rows line up one after another when the list scrolls into view
// (data-aos="ecg-stagger", styled in index.css).
export default function TeamRoster({ teams }) {
  return (
    <ul className="team-roster" data-aos="ecg-stagger">
      {teams.map(({ number, name, path, logo, accent }) => (
        <li className="team-row-item" key={number}>
          <Link to={path} className="team-row" style={{ '--team-accent': accent }}>
            <img className="team-row-logo" src={logo} alt="" />
            <span className="team-row-number">{number}</span>
            <span className="team-row-name">{name}</span>
            <span className="team-row-arrow" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
