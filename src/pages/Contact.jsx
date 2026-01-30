import React from 'react';
import '../styles/locationStyle.css';
import { COMPANY_INFO, MAP_LOCATION } from '../utils/constants';

const Contact = () => {
  return (
    <main>
      <section className="location-hero">
        <div className="location-hero-overlay"></div>
        <h1>Visit Our Office</h1>
        <p>We're here to help you with your next real estate venture.</p>
      </section>

      <section className="location-section">
        <div className="location-container">
          {/* Left Side: Information Panel */}
          <div className="info-panel fade-in">
            <h2>Get In Touch</h2>
            <p className="panel-subtitle">
              Find us at our headquarters in Gurugram or contact us directly.
            </p>

            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <span>Address</span>
                <p>{COMPANY_INFO.address}</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-phone"></i>
              <div>
                <span>Phone</span>
                <p><a href={`tel:${COMPANY_INFO.phone}`}>{COMPANY_INFO.phone}</a></p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <div>
                <span>Email</span>
                <p>
                  <a href={`mailto:${COMPANY_INFO.email}`}>
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-clock"></i>
              <div>
                <span>Business Hours</span>
                <p>{COMPANY_INFO.businessHours}</p>
              </div>
            </div>

            <a
              href={MAP_LOCATION.directionsUrl}
              className="directions-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>

          {/* Right Side: Google Map */}
          <div className="map-container fade-in">
            <iframe
              src={MAP_LOCATION.embedUrl}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PSY Maison Works Location"
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;