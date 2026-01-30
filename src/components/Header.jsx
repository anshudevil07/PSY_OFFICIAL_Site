import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/constants';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    // Close mobile menu
    setIsMenuOpen(false);
    
    // Scroll to top of page with smooth behavior
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Also reset scroll position for browser history
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual';
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo on Left */}
        <NavLink 
          to="/" 
          className="logo" 
          onClick={handleLinkClick}
        >
          <img src="/images/logo.jpeg" alt="PSY Maison Works Logo" />
        </NavLink>

        {/* Centered Navigation with Icons */}
        <nav className={`main-nav ${isMenuOpen ? 'mobile-active' : ''}`}>
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.path} className="nav-item">
                <NavLink 
                  to={link.path} 
                  className={({ isActive }) => 
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                  onClick={handleLinkClick}
                  end={link.path === '/'}
                >
                  {/* Icon with small gap */}
                  <i className={link.icon || getDefaultIcon(link.label)}></i>
                  {/* Text with small gap */}
                  <span className="nav-text">{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hamburger for Mobile */}
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
};

// Helper function for icons
const getDefaultIcon = (label) => {
  const icons = {
    'home': 'fas fa-home',
    'about': 'fas fa-info-circle',
    'services': 'fas fa-cogs',
    'projects': 'fas fa-building',
    'blog': 'fas fa-blog',
    'contact': 'fas fa-envelope'
  };
  return icons[label.toLowerCase()] || 'fas fa-link';
};

export default Header;