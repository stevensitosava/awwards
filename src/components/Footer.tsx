// src/components/Footer.tsx
import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);

  useGSAP(() => {
    const showAnim = gsap.from('.footer-container', { 
      yPercent: 100,
      paused: true,
      duration: 0.2
    }).progress(1);

    const hideFooter = () => {
      showAnim.reverse();
    };

    const showFooter = () => {
      showAnim.play();
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
      hideTimeout.current = setTimeout(hideFooter, 2000); // Desaparece después de 3 segundos
    };

    ScrollTrigger.create({
      start: "top top",
      end: "max",
      onUpdate: (self) => {
        if (self.direction === -1) {
          showFooter();
        } else {
          showAnim.reverse();
        }
      }
    });
  }, []);

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p className="footer-text">© {currentYear} Steven Dev. All rights reserved.</p>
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

