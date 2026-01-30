import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';
import Testimonials from '../components/Testimonials';
import { FEATURES } from '../data/constants';

const Home = () => {
  const slides = [
    './images/projectimg1.jpeg',
    './images/projectimg2.jpeg',
    './images/projectimg3.jpeg',
    './images/projectimg4.jpeg'
  ];

  useEffect(() => {
    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          if (delay) {
            entry.target.style.transitionDelay = delay + 's';
          }
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('[data-animation]').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="hero">
        <Slideshow slides={slides} />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Transforming Potential into Perfection</h1>
          <p className="hero-data">
            We see value where others see challenges, reviving India's
            underutilized real estate into vibrant, functional developments.
          </p>
          <Link to="/projects" className="hero-cta-btn">Explore Our Projects</Link>
        </div>
      </section>

      {/* 2. ABOUT US TEASER */}
      <section className="home-section about-teaser">
        <div className="container home-grid">
          <div className="about-teaser-image" data-animation="fade-in-up">
            <img src="/images/bgpic4.jpg" alt="Modern building architecture" />
          </div>
          <div
            className="about-teaser-text"
            data-animation="fade-in-up"
            data-delay="0.2"
          >
            <p className="pill-heading">Who We Are</p>
            <h2>Unlocking Hidden Value in Real Estate</h2>
            <p>
              At PSY Maison Works, we specialize in transforming stuck, stalled,
              or underutilized real estate assets across India. We don't just
              build structures; we restore trust and deliver renewed value to
              homebuyers, investors, and the community.
            </p>
            <Link to="/about" className="btn-primary">Learn More About Us</Link>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECT TEASER */}
      <section
        className="home-section featured-project"
        data-animation="fade-in-up"
      >
        <div className="container">
          <div className="project-card">
            <div className="project-card-image">
              <img src="/images/projectimg1.jpeg" alt="Orion Galaxy Project" />
            </div>
            <div className="project-card-content">
              <p className="pill-heading">Featured Project</p>
              <h2>Orion Galaxy</h2>
              <p className="project-location">
                <i className="fas fa-map-marker-alt"></i> Sector 68, Gurugram
              </p>
              <p>
                Once a delayed and stuck project, Orion Galaxy has been
                successfully revived and completed by PSY. This premium
                commercial and lifestyle hub now stands as a symbol of
                successful turnaround and timely delivery.
              </p>
              <Link to="/projects" className="btn-secondary">
                View Project Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY FEATURES SECTION */}
      <section className="home-section features-section">
        <div className="container">
          <h2 className="section-title" data-animation="fade-in-up">
            Our Core Strengths
          </h2>
          <div className="features-grid">
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                data-animation="fade-in-up"
                data-delay={`${(index + 1) * 0.1}`}
              >
                <i className={feature.icon}></i>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <Testimonials />

      {/* 6. LOCATION TEASER */}
      <section className="home-section location-teaser">
        <div className="container home-grid">
          <div className="location-teaser-text" data-animation="fade-in-up">
            <p className="pill-heading">Visit Us</p>
            <h2>Our Headquarters</h2>
            <p>
              Connect with our team of experts at our head office in the heart
              of Gurugram's commercial district. We're ready to discuss your
              next venture.
            </p>
            <p className="address">
              <i className="fas fa-map-marker-alt"></i> 18th Floor, M3M Broadway,
              Sector 71, Gurugram
            </p>
            <Link to="/contact" className="btn-primary">View Full Location</Link>
          </div>
          
          <div
            className="location-image-stack"
            data-animation="fade-in-up"
            data-delay="0.2"
          >
            <img src="/images/officeimg.jpeg" alt="Office 1" />
            <img src="/images/officeimg2.jpeg" alt="Office 2" />
            <img src="/images/officeimg3.jpeg" alt="Office 3" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;