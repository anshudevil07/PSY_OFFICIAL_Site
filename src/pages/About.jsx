import React, { useEffect, useState } from 'react';
import '../styles/aboutStyle.css';

const About = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);

  useEffect(() => {
    // Number counter animation
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute('data-target');
          const increment = target / 100;
          let current = 0;
          
          const updateCounter = () => {
            if (current < target) {
              current += increment;
              entry.target.textContent = Math.ceil(current);
              setTimeout(updateCounter, 20);
            } else {
              entry.target.textContent = target;
            }
          };
          
          updateCounter();
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
    
    // Scroll animations
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          if (delay) {
            entry.target.style.transitionDelay = delay + 's';
          }
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('[data-animation]').forEach(el => animationObserver.observe(el));
    
    return () => {
      observer.disconnect();
      animationObserver.disconnect();
    };
  }, []);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionItems = [
    {
      title: '1. Underwriting Distressed Projects',
      content: {
        p: 'We begin by identifying potential in stalled or incomplete assets. Our due diligence process includes:',
        list: [
          'Legal vetting of property documents',
          'Financial viability and risk assessment',
          'Structural and regulatory evaluations'
        ]
      }
    },
    {
      title: '2. Strategic Redevelopment & Project Management',
      content: {
        p: 'Once we take over, our in-house team handles:',
        list: [
          'Architectural redesign and structural engineering',
          'Regulatory approvals and compliance',
          'Contractor coordination and timeline management'
        ]
      }
    },
    {
      title: '3. On-Site Construction Execution',
      content: {
        p: 'Unlike companies that rely solely on third parties, we stay hands-on:',
        list: [
          'Daily project supervision',
          'Quality checks at every stage',
          'Cost and time optimization'
        ]
      }
    },
    {
      title: '4. Marketing & Sales',
      content: {
        p: 'After redevelopment, we take charge of:',
        list: [
          'Branding and positioning the asset',
          'Transparent pricing strategies',
          'End-to-end sales assistance to buyers and investors'
        ]
      }
    }
  ];

  const teamMembers = [
    {
      name: 'Devendra Rao',
      role: 'Executive Director',
      image: '/images/devendra.jpeg',
      linkedin: 'https://www.linkedin.com/in/devendra-rao-b736317/',
      instagram: '#'
    },
    {
      name: 'Anish Raghawa',
      role: 'Executive Director',
      image: '/images/team/sarah-taylor.jpg',
      linkedin: '#',
      instagram: '#'
    },
    {
      name: 'S.K Khanna',
      role: 'Business Advisor',
      image: '/images/team/trent-blake.jpg',
      linkedin: '#',
      instagram: '#'
    },
    {
      name: 'Neha Rao',
      role: 'Research Specialist',
      image: '/images/team/jos-butler.jpg',
      linkedin: '#',
      instagram: '#'
    }
  ];

  return (
    <main>
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <h1>About PSY Maison Works</h1>
        <p>Creating Value Where Others See Challenges</p>
      </section>

      <section className="about-content">
        <div className="container">
          {/* Two-Column Introduction Section */}
          <div className="intro-grid">
            <div className="intro-text">
              <h2 data-animation="fade-in-up">Unlocking Hidden Potential in Indian Real Estate.</h2>
              <p data-animation="fade-in-up" data-delay="0.2">
                At PSY Maison Works, we don't just see land and buildings — we see untapped potential. 
                Where others see obstacles, we see opportunities to create lasting value. 
                Specializing in unlocking the latent worth of stuck, stalled, and underutilized real 
                estate assets across India, we step in as underwriters, project managers, and 
                transformation leaders to turn dormant developments into thriving, income-generating assets.
              </p>
              <p data-animation="fade-in-up" data-delay="0.3">
                Founded in 2024 and headquartered in Gurugram, Haryana, PSY Maison Works brings 
                together a multi-disciplinary team of highly skilled professionals with proven 
                expertise in legal frameworks, financial modeling, construction management, and 
                strategic marketing.
              </p>
            </div>
            <div className="intro-image" data-animation="fade-in-up" data-delay="0.4">
              <img src="/images/projectimg1.jpeg" alt="Modern architecture" />
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mission-statement" data-animation="fade-in-up">
            <i className="fas fa-bullseye"></i>
            <h2>Our Mission</h2>
            <blockquote>
              "To revive India's underutilized and distressed real estate spaces into vibrant, 
              functional developments by providing strategic, ethical, and efficient redevelopment solutions."
            </blockquote>
          </div>

          {/* Our Approach Section */}
          <div className="approach-section">
            <div className="approach-cards">
              <div className="card" data-animation="fade-in-up" data-delay="0.1">
                <i className="fas fa-magnifying-glass-chart"></i>
                <h3>Deep Due Diligence</h3>
                <p>We begin with rigorous legal, financial, and structural assessments to identify true potential and mitigate risk from day one.</p>
              </div>
              <div className="card" data-animation="fade-in-up" data-delay="0.2">
                <i className="fas fa-people-roof"></i>
                <h3>On-Site Leadership</h3>
                <p>Our culture thrives on real-time, on-site decision-making, ensuring quality control and collaborative problem-solving.</p>
              </div>
              <div className="card" data-animation="fade-in-up" data-delay="0.3">
                <i className="fas fa-handshake"></i>
                <h3>Restoring Trust</h3>
                <p>We don't just build structures; we restore trust with homebuyers and investors through transparency and reliability.</p>
              </div>
            </div>
          </div>

          {/* What We Do Accordion */}
          <div className="what-we-do" data-animation="fade-in-up">
            <h2 className="section-title">What We Do</h2>
            <div className="accordion">
              {accordionItems.map((item, index) => (
                <div key={index} className="accordion-item">
                  <button 
                    className={`accordion-header ${activeAccordion === index ? 'active' : ''}`}
                    onClick={() => toggleAccordion(index)}
                  >
                    <span>{item.title}</span>
                    <i className="fas fa-chevron-down"></i>
                  </button>
                  <div 
                    className="accordion-content"
                    style={{
                      maxHeight: activeAccordion === index ? '500px' : '0',
                      padding: activeAccordion === index ? '20px' : '0 20px'
                    }}
                  >
                    <p>{item.content.p}</p>
                    <ul>
                      {item.content.list.map((listItem, idx) => (
                        <li key={idx}>{listItem}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="stats-section" data-animation="fade-in-up">
            <h2 className="section-title">Our Impact in Numbers</h2>
            <div className="stats-container">
              <div className="stat-item">
                <i className="fas fa-project-diagram"></i>
                <span className="stat-number" data-target="25">0</span>
                <p>Projects Underwritten</p>
              </div>
              <div className="stat-item">
                <i className="fas fa-users"></i>
                <span className="stat-number" data-target="1200">0</span>
                <p>Families Housed</p>
              </div>
              <div className="stat-item">
                <i className="fas fa-chart-line"></i>
                <span className="stat-number" data-target="40">0</span>
                <p>% Value Increase</p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="team-section" data-animation="fade-in-up">
            <p className="pill-heading">Experts Behind The Company</p>
            <h2 className="section-title">The Dream Team</h2>
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-member-card">
                  <img src={member.image} alt={member.name} className="profile-pic" />
                  <h3>{member.name}</h3>
                  <p className="job-title">{member.role}</p>
                  <div className="social-icons">
                    <a href={member.linkedin} className="fb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href={member.instagram} className="insta" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;