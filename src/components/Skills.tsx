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
    const title = document.querySelector('.section-title-skills');
    const words = gsap.utils.toArray<HTMLElement>('.skill-word');
    if (!section || !title || words.length === 0) return;

    // Esta única línea de tiempo controla todo y es sensible al scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'top 20%',
        scrub: 1, // <-- Esto hace que sea sensible al scroll en ambas direcciones
      }
    });

    // Anima el título
    tl.from(title, {
      opacity: 0,
      y: 50,
    });

    // Anima las palabras
    tl.from(words, {
      opacity: 0,
      filter: 'blur(5px)',
      x: () => gsap.utils.random(-200, 200), 
      y: () => gsap.utils.random(-100, 100),
      stagger: 0.05,
    }, '<0.2');

    // Efecto magnético para el cursor (funciona independientemente del scroll)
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
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
    
  }, []);

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title-skills">Habilidades & Tecnologías</h2>
      <div className="skills-wall-container">
        {skills.map((skill, index) => (
          <h2 className="skill-word" key={index}>{skill}</h2>
        ))}
      </div>
    </section>
  );
};

export default Skills;