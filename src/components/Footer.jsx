import React from 'react';
import { FOOTER_CONTACT, SOCIAL_LINKS } from '../data/constants';

const Footer = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-container">
        {/* Column 1: About Us */}
        <div className="footer-column footer-about">
          <h3>About Us</h3>
          <p>
            At PSY Maison Works, we believe in creating value where others see
            challenges. We revive India's underutilized real estate into
            vibrant, functional developments.
          </p>
          <div className="social-icons">
            {SOCIAL_LINKS.map((social) => (
              <a href="#" key={social.label} aria-label={social.label}>
                <i className={social.icon}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Contact Us */}
        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <i className="fas fa-map-marker-alt"></i>
              <span>{FOOTER_CONTACT.address}</span>
            </li>
            <li>
              <i className="fas fa-phone"></i>
              <a href={`tel:${FOOTER_CONTACT.phone1}`}>{FOOTER_CONTACT.phone1}</a>
            </li>
            <li>
              <i className="fas fa-mobile-alt"></i>
              <a href={`tel:${FOOTER_CONTACT.phone2}`}>{FOOTER_CONTACT.phone2}</a>
            </li>
            <li>
              <i className="fas fa-envelope"></i>
              <a href={`mailto:${FOOTER_CONTACT.email}`}>
                {FOOTER_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Latest Projects */}
        <div className="footer-column footer-properties">
          <h3>Latest Projects</h3>
          <ul>
            <li>
              <a href="/projects">
                <img src="/images/projectimg1.jpeg" alt="Orion Galaxy" />
                <div>
                  <span className="property-title">ORION GALAXY</span>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 PSY Maison Works. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;