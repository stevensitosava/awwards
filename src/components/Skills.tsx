// src/components/Skills.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  'React', 'Python', 'TypeScript', 'JavaScript', 'Flask', 'Django', 'Pandas', 
  'Numpy', 'Scikit-learn', 'GSAP', 'Next.js', 'Three.js', 'Node.js', 
  'Figma', 'CSS', 'HTML', 'Tailwind CSS', 'GraphQL', 'MongoDB', 
  'PostgreSQL', 'Docker', 'N8N', 'Git',
];

const Skills: React.FC = () => {
  useGSAP(() => {
  const section = document.querySelector('.skills-section');
  const titleLetters = gsap.utils.toArray<HTMLElement>('.skill-letter');
  const words = gsap.utils.toArray<HTMLElement>('.skill-word');

  if (!section || titleLetters.length === 0 || words.length === 0) return;

  // Mapa de colores por tecnología
  const skillColors: Record<string, string> = {
    'React': '#61DBFB',
    'Python': '#FFD43B',
    'TypeScript': '#007ACC',
    'JavaScript': '#F7DF1E',
    'Flask': '#ff00b3ff',
    'Django': '#092E20',
    'Pandas': '#150458',
    'Numpy': '#013243',
    'Scikit-learn': '#F7931E',
    'GSAP': '#88CE02',
    'Next.js': '#e5ff00ff',
    'Three.js': '#f18960ff',
    'Node.js': '#339933',
    'Figma': '#F24E1E',
    'CSS': '#2965F1',
    'HTML': '#E34F26',
    'Tailwind CSS': '#38B2AC',
    'GraphQL': '#E10098',
    'MongoDB': '#47A248',
    'PostgreSQL': '#336791',
    'Docker': '#2496ED',
    'N8N': '#FF4400',
    'Git': '#F05032',
  };

  // 🔹 Timeline principal sensible al scroll
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 70%',
      end: 'top 20%',
      scrub: 1,
    }
  });

  // Animación de entrada del título letra por letra
  tl.from(titleLetters, {
    opacity: 0,
    y: 40,
    stagger: 0.05,
    ease: 'power3.out',
  });

  // Animación dispersa de las palabras
  tl.from(words, {
    opacity: 0,
    filter: 'blur(5px)',
    x: () => gsap.utils.random(-200, 200),
    y: () => gsap.utils.random(-100, 100),
    stagger: 0.05,
  }, '<0.2');

  // 🎯 Hover en letras del título
  titleLetters.forEach(letter => {
    letter.addEventListener('mouseenter', () => {
      gsap.to(letter, { scale: 1.25, duration: 0.4, ease: "elastic.out(1, 0.4)" });
    });
    letter.addEventListener('mouseleave', () => {
      gsap.to(letter, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.4)" });
    });
  });

  // 🎯 Hover individual de cada palabra con color
  words.forEach(word => {
    const color = skillColors[word.textContent || ''] || '#fff';
    word.addEventListener('mouseenter', () => {
      gsap.to(word, { scale: 1.3, color: color, duration: 0.1, ease: 'elastic.out(1, 0.4)' });
    });
    word.addEventListener('mouseleave', () => {
      gsap.to(word, { scale: 1, color: '#fff', duration: 0.1, ease: 'elastic.out(1, 0.4)' });
    });
  });

  // 🎯 Efecto magnético del cursor
  const handlePointerMove = (x: number, y: number) => {
    words.forEach(word => {
      const { left, top, width, height } = word.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
      if (distance === 0) return;

      const magnetStrength = gsap.utils.mapRange(300, 0, 0, 20);
      const displacement = magnetStrength(distance);
      const directionX = (x - centerX) / distance;
      const directionY = (y - centerY) / distance;

      gsap.to(word, {
        x: directionX * displacement,
        y: directionY * displacement,
        duration: 0.8,
        ease: 'power3.out',
      });
    });
  };

  const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
  };
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('touchmove', onTouchMove);

  // 🔹 Timeline de parpadeo tipo escalera (solo la primera vez que se entra)
  const tlBlink = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      once: true, // solo se ejecuta una vez
    }
  });

  words.forEach((word, index) => {
    const color = skillColors[word.textContent || ''] || '#fff';
    tlBlink.to(word, { color: color, scale: 1.2, duration: 0.3, ease: 'power1.out' }, index * 0.1)
           .to(word, { color: '#fff', scale: 1, duration: 0.3, ease: 'power1.out' }, index * 0.1 + 0.3);
  });

  // 🔹 Cleanup al desmontar
  return () => {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('touchmove', onTouchMove);
  };

}, []);

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title-skills">
        {"Skills & Technologies".split("").map((char, index) => (
          <span key={index} className="skill-letter">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h2>
      <div className="skills-wall-container">
        {skills.map((skill, index) => (
          <h2 className="skill-word" key={index}>{skill}</h2>
        ))}
      </div>
    </section>
  );
};

export default Skills;