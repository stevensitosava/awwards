// src/components/Footer.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  useGSAP(() => {
    // Animación de entrada para el footer
    gsap.from('.footer-container', {
      opacity: 0,
      y: 50,
      scrollTrigger: {
        trigger: '.footer-container',
        start: 'top 95%', // Se activa cuando el 95% del footer es visible
        toggleActions: 'play none none none',
      }
    });
  }, []);

  return (
    <footer className="footer-container">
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