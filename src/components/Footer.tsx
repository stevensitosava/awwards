// src/components/Footer.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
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
        start: 'top 90%', // El punto donde empieza a aparecer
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
        <p>No es el fin, sigue scrolleando...</p>
      </div>

      <div className="footer-content">
        <p className="footer-text">© 2025 Steven Dev. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;