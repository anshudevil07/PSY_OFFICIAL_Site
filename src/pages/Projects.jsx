import React, { useState, useEffect } from 'react';
import '../styles/projectsStyle.css';

const Projects = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const slides = [
    '/images/projectimg1.jpeg',
    '/images/projectimg2.jpeg',
    '/images/projectimg5.jpeg',
    '/images/projectimg6.jpeg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <main>
      <section className="project-section">
        <div className="project-container">
          {/* Left Column: Image Slider */}
          <div className="project-slideshow fade-in">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`project-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide})` }}
              ></div>
            ))}

            <button className="slide-nav prev" onClick={prevSlide}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="slide-nav next" onClick={nextSlide}>
              <i className="fas fa-chevron-right"></i>
            </button>
            <div className="slide-dots">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                ></div>
              ))}
            </div>
          </div>

          {/* Right Column: Project Content */}
          <div className="project-content fade-in">
            <h1>Orion Galaxy</h1>
            <a
              href="https://www.google.com/maps/place/ORION+GALAXY+SEC-68+GURGAON/@28.3826946,77.048907,729m/data=!3m1!1e3!4m6!3m5!1s0x390d230e3cf493dd:0x57a778730a244b45!8m2!3d28.3834301!4d77.0487629!16s%2Fg%2F11g0g_j1g_!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDcxMy4wIKXMDSoASAFQAw%3D%3D"
              className="map"
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="project-location">
                <i className="fas fa-map-marker-alt"></i> Sector 68, Gurugram
              </p>
            </a>

            <div className="project-description">
              <p>
                Orion Galaxy is a premium commercial and lifestyle hub
                strategically located in Sector 68, Gurgaon. Once a delayed and
                stuck project, it has now been successfully revived,
                underwritten, and completed by PSY, a trusted name in real
                estate redevelopment and project execution.
              </p>

              <div 
                className="more-content" 
                id="more-content-area"
                style={{ maxHeight: isExpanded ? '1000px' : '0' }}
              >
                <p>
                  With a vision to breathe new life into incomplete assets, PSY
                  took over Orion Galaxy and transformed it into a thriving
                  space for businesses, startups, retail, and lifestyle
                  ventures. The project now stands as a symbol of successful
                  turnaround, timely delivery, and world-class infrastructure.
                </p>
                <p>
                  Orion Galaxy features modern commercial spaces, retail
                  outlets, and premium amenities — designed to meet the needs of
                  today's entrepreneurs and professionals. Located along the
                  fast-developing Sohna Road corridor, it offers excellent
                  connectivity, robust infrastructure, and a future-ready
                  ecosystem for growth.
                </p>
              </div>

              {/* Button Container */}
              <div className={`button-container ${isExpanded ? 'expanded' : ''}`} id="button-container">
                <button className="read-more-btn" id="read-more-btn" onClick={toggleReadMore}>
                  {isExpanded ? 'Read Less ' : 'Read More '}
                  <i className={`fas fa-arrow-${isExpanded ? 'up' : 'down'}`}></i>
                </button>
                <a
                  href="/Brochure/Brochure.pdf"
                  className="download-btn"
                  id="download-btn"
                  download
                >
                  Download Brochure <i className="fas fa-download"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;