// src/components/Hero.tsx
import React, { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Hero.css';

interface HeroProps {
  play: boolean;
}

const Hero: React.FC<HeroProps> = ({ play }) => {
  const title = "STEVEN DEV";
  const subtitle = "Creative Developer & Web Designer";

  useGSAP(() => {
    if (!play) return;

    const letters = gsap.utils.toArray<HTMLElement>('.title-char');

    // Animación de entrada
    gsap.from(letters, {
      y: '100%',
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.12,
    });

    gsap.from('.hero-subtitle', {
      y: 20,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.8,
    });

    // Hover/salto de cada letra
    letters.forEach(letter => {
      letter.addEventListener('mouseenter', () => {
        gsap.to(letter, { y: -20, scale: 1.25, duration: 0.4, ease: 'elastic.out(1,0.4)' });
      });
      letter.addEventListener('mouseleave', () => {
        gsap.to(letter, { y: 0, scale: 1, duration: 0.4, ease: 'elastic.out(1,0.4)' });
      });
    });
  }, [play]); // 👈 se dispara cuando play cambie a true

  return (
    <section id='inicio' className="hero-container">
      <h1 className="hero-title">
        {title.split('').map((char, index) => (
          <span className="title-char" key={index}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
      <p className="hero-subtitle">{subtitle}</p>
    </section>
  );
};

export default Hero;

