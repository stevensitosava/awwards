// src/pages/HomePage.tsx

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';

const HomePage: React.FC = () => {
  const location = useLocation();

  useGSAP(() => {
    // --- LÍNEA DE TIEMPO MAESTRA ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-container',
        start: 'top top',
        end: '+=2000',
        scrub: true,
        pin: true,
      }
    });

    tl.to('.hero-container', {
      scale: 10,
      opacity: 0,
      ease: 'power1.in',
    });

    // --- LÓGICA PARA SALTAR LA ANIMACIÓN (CORREGIDA) ---
    // Si la URL contiene el ancla #proyectos...
    if (location.hash === '#proyectos' && tl.scrollTrigger) {
      tl.scrollTrigger.scroll(tl.scrollTrigger.end);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <ProjectList />
    </>
  );
};

export default HomePage;