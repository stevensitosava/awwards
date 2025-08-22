// src/components/Footer.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  useGSAP(() => {
    // --- Animación Corregida ---
    gsap.to('.scroll-prompt', {
      opacity: 1,
      y: 0,
      visibility: 'visible',
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.footer-container',
        start: 'top 100%', // El punto donde empieza a aparecer
        end: 'bottom top',   // Un punto final lejano para que no desaparezca por abajo
        // LA CLAVE: Estas acciones aseguran el comportamiento correcto
        // (onEnter, onLeave, onEnterBack, onLeaveBack)
        toggleActions: 'play none none reverse',
      }
    });
  }, []);

  return (
    <footer className="footer-container">
      <div className="scroll-prompt">
        <p>It's not the end, keep scrolling...</p>
      </div>

      <div className="footer-content">
        <p className="footer-text">
  © {currentYear} Steven Dev. Todos los derechos reservados — Designed and built by me.
</p>
        <div className="footer-links">
          <a href="https://github.com/Stevensavarin" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/steven-savarin/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/StevenSaWarin" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;