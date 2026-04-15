import React, { useState, useEffect } from 'react';

export default function Navbar({ activePage, setPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar scroll shadow handle karne ke liye
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page) => {
    setPage(page);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar" id="navbar" style={{ boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : '0 2px 20px rgba(0,0,0,0.3)' }}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => handleNavClick('home')}>
          <span className="logo-icon">⚖️</span>
          <span className="logo-text">NyaySarthi</span>
        </div>

        <ul className="nav-links">
          <li><a href="#" className={activePage === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a></li>
          <li><a href="#" className={activePage === 'upload' ? 'active' : ''} onClick={(e) => { e.preventDefault(); handleNavClick('upload'); }}>Upload</a></li>
          <li><a href="#" className={activePage === 'cases' ? 'active' : ''} onClick={(e) => { e.preventDefault(); handleNavClick('cases'); }}>My Cases</a></li>
          <li><a href="#" className={activePage === 'help' ? 'active' : ''} onClick={(e) => { e.preventDefault(); handleNavClick('help'); }}>Legal Help</a></li>
        </ul>

        <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          <i data-lucide="menu"></i>
        </button>
      </div>

      <ul className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('upload'); }}>Upload</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('cases'); }}>My Cases</a></li>
        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('help'); }}>Legal Help</a></li>
      </ul>
    </nav>
  );
}