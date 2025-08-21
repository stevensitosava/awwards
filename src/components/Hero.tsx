// src/components/Hero.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Hero.css';

const Hero: React.FC = () => {
  const title = "STEVEN DEV";
  const subtitle = "Creative Developer & Web Designer";

  useGSAP(() => {
    // La única animación aquí es la de entrada
    gsap.from('.title-char', {
      y: '100%',
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.05,
    });

    gsap.from('.hero-subtitle', {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.8,
    });
  });

  return (
    <section id='inicio' className="hero-container">
      <h1 className="hero-title">
        {title.split('').map((char, index) => (
          <span className="title-char-container" key={index}>
            <span className="title-char" data-char={char}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </h1>
      <p className="hero-subtitle">{subtitle}</p>
    </section>
  );
};

export default Hero;