import { useEffect, useRef, useState } from 'react'
import './Navbar.css'
// Not rendered here; imported so Button.css keeps its early place in the stylesheet order
import '../button/Button.css'
import logo from '/assets/logo.webp'
import { Link, NavLink, useLocation } from 'react-router-dom'

// Same breakpoint as the stylesheet
const MOBILE_MAX = 960;

const LINKS = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About Us' },
    { to: '/sponsors', label: 'Sponsors' },
    { to: '/teams', label: 'Our Teams' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
    { to: '/join', label: 'Join' },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(false);
    const menuButton = useRef(null);
    const { key } = useLocation();

    // Any navigation closes the mobile menu: its links, the logo, Back and Forward
    useEffect(() => setOpen(false), [key]);

    // Escape closes it and hands focus back to the button
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setOpen(false);
                menuButton.current.focus();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open]);

    // Tabbing past the last link closes it, so focus never lands behind the sheet
    const handleBlur = ({ currentTarget, relatedTarget }) => {
        if (relatedTarget && !currentTarget.contains(relatedTarget)) {
            setOpen(false);
        }
    };

    useEffect(() => {
        // Solid bar once the page has scrolled; transparent over the top of the page
        const handleScroll = () => setVisible(window.scrollY !== 0);

        // The mobile menu only exists at narrow widths
        const handleResize = () => {
            if (window.innerWidth > MOBILE_MAX) {
                setOpen(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <nav className={`navbar ${visible ? 'visible' : 'hidden'} ${open ? 'menu-open' : ''}`} onBlur={handleBlur}>
            <Link to='/' className='navbar-logo'>
                <img src={logo} alt="Logo" className='logo' />
            </Link>
            <button
                ref={menuButton}
                type='button'
                className='menu-icon'
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls='nav-menu'
            >
                <i className={open ? 'fas fa-times' : 'fas fa-bars'} aria-hidden='true' />
            </button>
            <ul id='nav-menu' className={open ? 'nav-menu active' : 'nav-menu'}>
                {LINKS.map(({ to, label, end }) => (
                    <li className='nav-item' key={to}>
                        {/* Styled by aria-current, not NavLink's "active" class:
                            .nav-menu.active already means "mobile menu open" */}
                        <NavLink
                            to={to}
                            end={end}
                            className={() => 'nav-links'}
                        >
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar
