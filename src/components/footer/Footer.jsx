import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '/assets/logo.webp';
import instagramLogo from '/assets/InstagramLogo.webp';

function Footer() {
    return (
        <footer className="footer-container">
            <div className="footer-inner">
                <h2 className="footer-title">Join Our Organization</h2>

                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <img src={logo} alt="ECG Robotics Logo" className="social-logo" />
                    </Link>
                    <small className="website-rights">ECG Robotics © 2025</small>
                </div>

                <div className="footer-join-grid">
                    <div className="footer-join-section">
                        <h3>Students</h3>
                        <p>
                            ECG Robotics welcomes students from the Greater Triad Region in North Carolina.
                            Join Triple Strange, our FRC team, or one of our four FTC teams 
                            to <a href="/join">become a part of our club</a>.
                        </p>
                    </div>

                    <div className="footer-join-section">
                        <h3>Adults</h3>
                        <p>
                            ECG Robotics is student-led, but we rely on parents and mentors to
                            support and guide our students. Contact us 
                            at <a href="mailto:info@ecgrobotics.org">info@ecgrobotics.org</a> to learn how you can help.
                        </p>
                    </div>

                    <div className="footer-join-section">
                        <h3>Businesses</h3>
                        <p>
                            Building championship-winning robots is no small task. Your business can help inspire
                            the next generation of engineers and leaders. <a href="/sponsors">Learn more here</a>.
                        </p>
                    </div>
                </div>

                <div className="social-icons">
                    <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_top">
                    <input type="hidden" name="cmd" value="_s-xclick" />
                    <input type="hidden" name="hosted_button_id" value="CX6UZ8EPPVX7C" />
                    <input type="image" src="https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif" border="0" name="submit" alt="Donate via PayPal" />
                    <img loading="lazy" decoding="async" alt="" border="0" src="https://www.paypalobjects.com/en_US/i/scr/pixel.gif" width="1" height="1" />
                    </form>
                    <a
                        href="https://www.instagram.com/ecg.robotics/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-link"
                        aria-label="Instagram"
                    >
                        <img loading="lazy" decoding="async" src={instagramLogo} alt="Instagram" className="social-icon-img" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
