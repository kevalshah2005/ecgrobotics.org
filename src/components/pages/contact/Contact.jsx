import React from "react";
import "./Contact.css";

const teamContacts = [
    { label: "FRC Team 1533:", email: "frc1533@ecgrobotics.org" },
    { label: "FTC Team 731:", email: "ftc731@ecgrobotics.org" },
    { label: "FTC Team 5795:", email: "ftc5795@ecgrobotics.org" },
    { label: "FTC Team 6183:", email: "ftc6183@ecgrobotics.org" },
    { label: "FTC Team 10195:", email: "ftc10195@ecgrobotics.org" },
];

const leadershipContacts = [
    { label: "Parent President:", email: "boardpresident@ecgrobotics.org" },
    { label: "Student President:", email: "studentpresident@ecgrobotics.org" },
    { label: "Student Vice President:", email: "studentvp@ecgrobotics.org" },
    { label: "Business Lead:", email: "student-treasurer@ecgrobotics.org" },
    { label: "Outreach:", email: "outreach@ecgrobotics.org" },
];

// plain helper (not a component): one ruled row per address
const renderRows = (contacts) => (
    <dl className="contact-rows ecg-rule" data-aos="ecg-stagger">
        {contacts.map(({ label, email }) => (
            <div className="contact-row" key={email}>
                <dt>{label}</dt>
                <dd>
                    <a className="ecg-ink" href={`mailto:${email}`}>{email}</a>
                </dd>
            </div>
        ))}
    </dl>
);

const Contact = () => (
    <div className="contact-container ecg-shell">
        <header className="ecg-pagehead">
            <h1 className="ecg-pagehead-title ecg-mask">
                <span>Contact Us</span>
            </h1>
            <p className="ecg-pagehead-deck ecg-enter" style={{ "--ecg-i": 1 }}>
                Have a question or need more information? Reach out to us!
            </p>
        </header>
        <div className="contact-grid">
            <dl className="contact-general" data-aos="ecg-stagger">
                <div className="contact-item">
                    <dt>Email:</dt>
                    <dd>
                        <a className="ecg-ink" href="mailto:info@ecgrobotics.org">info@ecgrobotics.org</a>
                    </dd>
                </div>
                <div className="contact-item">
                    <dt>Instagram:</dt>
                    <dd>
                        <a className="ecg-ink" href="https://instagram.com/ecg.robotics" target="_blank" rel="noopener noreferrer">@ecg.robotics</a>
                    </dd>
                </div>
                <div className="contact-item">
                    <dt>Facebook:</dt>
                    <dd>
                        <a className="ecg-ink" href="https://www.facebook.com/ecgrobotics" target="_blank" rel="noopener noreferrer">ecgrobotics</a>
                    </dd>
                </div>
                <div className="contact-item">
                    <dt>Mailing Address:</dt>
                    <dd>
                        <address>
                            ECG Robotics<br />
                            624D Guilford College Road<br />
                            Greensboro, NC 27410
                        </address>
                    </dd>
                </div>
            </dl>
            <div className="contact-directory">
                <section className="contact-group">
                    <h2 className="contacts-header ecg-enter" style={{ "--ecg-i": 2 }}>Team Contacts</h2>
                    {renderRows(teamContacts)}
                </section>
                <section className="contact-group">
                    <h2 className="contacts-header ecg-enter" style={{ "--ecg-i": 3 }}>Leadership Contacts</h2>
                    {renderRows(leadershipContacts)}
                </section>
            </div>
        </div>
    </div>
);

export default Contact;
