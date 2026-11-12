import { Link } from 'react-router-dom';
import './TeamRow.css';

// A list of teams, one per row, separated by hairlines.
// The rows line up one after another when the list scrolls into view
// (data-aos="ecg-stagger", styled in index.css).
export function TeamRoster({ children }) {
  return (
    <ul className="team-roster" data-aos="ecg-stagger">
      {children}
    </ul>
  );
}

// One team: logo, number, name, arrow. The whole row is the link.
// accent is the colour the number takes on hover/focus (orange unless told otherwise).
export default function TeamRow({ src, number, title, path, accent = 'var(--orange)' }) {
  return (
    <li className="team-row-item">
      <Link to={path} className="team-row" style={{ '--team-accent': accent }}>
        <img className="team-row-logo" src={src} alt="" />
        <span className="team-row-number">{number}</span>
        <span className="team-row-name">{title}</span>
        <span className="team-row-arrow" aria-hidden="true">→</span>
      </Link>
    </li>
  );
}
