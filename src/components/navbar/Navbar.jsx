import { useEffect, useState } from 'react'
import './Navbar.css'
// Not rendered here; imported so Button.css keeps its early place in the stylesheet order
import '../button/Button.css'
import logo from '/assets/logo.webp'
import { Link, NavLink } from 'react-router-dom'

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
    const [click, setClick] = useState(false);
    const [visible, setVisible] = useState(false);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    useEffect(() => {
        // Solid bar once the page has scrolled; transparent over the top of the page
        const handleScroll = () => setVisible(window.scrollY !== 0);

        // The mobile menu only exists at narrow widths
        const handleResize = () => {
            if (window.innerWidth > MOBILE_MAX) {
                setClick(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setClick(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <nav className={`navbar ${visible ? 'visible' : 'hidden'} ${click ? 'menu-open' : ''}`}>
            <Link to='/' className='navbar-logo' onClick={closeMobileMenu}>
                <img src={logo} alt="Logo" className='logo' />
            </Link>
            <button
                type='button'
                className='menu-icon'
                onClick={handleClick}
                aria-label={click ? 'Close menu' : 'Open menu'}
                aria-expanded={click}
                aria-controls='nav-menu'
            >
                <i className={click ? 'fas fa-times' : 'fas fa-bars'} aria-hidden='true' />
            </button>
            <ul id='nav-menu' className={click ? 'nav-menu active' : 'nav-menu'}>
                {LINKS.map(({ to, label, end }) => (
                    <li className='nav-item' key={to}>
                        {/* Styled by aria-current, not NavLink's "active" class:
                            .nav-menu.active already means "mobile menu open" */}
                        <NavLink
                            to={to}
                            end={end}
                            className={() => 'nav-links'}
                            onClick={closeMobileMenu}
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
