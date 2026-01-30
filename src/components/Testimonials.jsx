import React from 'react';
import { TESTIMONIALS } from '../data/constants';

const Testimonials = () => {
  const renderStars = (count) => {
    const stars = [];
    const fullStars = Math.floor(count);
    const hasHalfStar = count % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }
    
    // Fill remaining stars
    const remaining = 5 - Math.ceil(count);
    for (let i = 0; i < remaining; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
    }
    
    return stars;
  };

  return (
    <section className="home-section testimonials-section">
      <div className="container">
        <div className="section-header" data-animation="fade-in-up">
          <p className="pill-heading">Client Feedback</p>
          <h2>Trusted by Clients</h2>
          <p className="section-subtitle">
            We pride ourselves on building strong, lasting relationships with our clients, 
            grounded in trust, transparency, and exceptional results.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <div 
              key={index} 
              className="testimonial-card" 
              data-animation="fade-in-up" 
              data-delay={`${(index + 1) * 0.1}`}
            >
              <div className="stars">
                {renderStars(testimonial.stars)}
              </div>
              <h3>{testimonial.title}</h3>
              <p>{testimonial.text}</p>
              <div className="author">
                <div>
                  <span className="author-name">{testimonial.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;