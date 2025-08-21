import React, { useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Header.css';

gsap.registerPlugin(ScrollTrigger);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useGSAP(() => {
    const showAnim = gsap.from('.header-container', { 
      yPercent: -100,
      paused: true,
      duration: 0.2
    }).progress(1);

    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (!isMenuOpen) {
          if (self.direction === -1) showAnim.play();
          else showAnim.reverse();
        }
      }
    });

    return () => trigger.kill();
  }, { dependencies: [isMenuOpen] });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (id: string) => {
    if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  return (
    <header className="header-container">
      <div className="header-logo">
        <button onClick={() => scrollToSection('top')}>Steven Dev</button>
      </div>

      {/* Desktop Navigation */}
      <nav className="header-nav-desktop">
        <button onClick={() => scrollToSection('proyectos')}>Proyectos</button>
        <button onClick={() => scrollToSection('skills')}>Habilidades</button>
        <button onClick={() => scrollToSection('contacto')}>Contacto</button>
      </nav>

      {/* Hamburger */}
      <button 
        className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <nav>
          <button onClick={() => scrollToSection('proyectos')}>Proyectos</button>
          <button onClick={() => scrollToSection('skills')}>Habilidades</button>
          <button onClick={() => scrollToSection('contacto')}>Contacto</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

