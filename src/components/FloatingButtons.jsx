import React, { useState, useEffect } from 'react';

const FloatingButtons = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <a 
        href="#" 
        className="settings-button" 
        onClick={(e) => { e.preventDefault(); toggleTheme(); }}
        title="Toggle Theme"
      >
        <i className={isDarkMode ? "fas fa-sun" : "fas fa-moon"}></i>
      </a>
      
      <a 
        href="#" 
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={(e) => { e.preventDefault(); scrollToTop(); }}
      >
        <i className="fas fa-arrow-up"></i>
      </a>
    </>
  );
};

export default FloatingButtons;