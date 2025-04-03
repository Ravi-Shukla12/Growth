import React, { useState } from 'react';
import './css/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => {
          e.preventDefault();
          scrollToSection('home');
        }}>
          Growth<span>Crafto</span>
        </a>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item h-color ">
              <a href="#home" className="nav-link h-active" onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}>Home</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}>About</a>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}>Services</a>
            </li>
            <li className="nav-item">
              <a href="#case-studies" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('case-studies');
              }}>Work</a>
            </li>
            <li className="nav-item">
              <a href="#testimonials" className="nav-link" onClick={(e) => {
                e.preventDefault();
                scrollToSection('testimonials');
              }}>reviews</a>
            </li>
          </ul>
        </div>

        <a href="#contact" className="contact-btn" onClick={(e) => {
          e.preventDefault();
          scrollToSection('contact');
        }}>
          Contact Us 
          <i className="fas fa-arrow-right"></i>
        </a>

        <button className="menu-btn" onClick={toggleMenu}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
