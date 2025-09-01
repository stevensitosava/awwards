// src/pages/HomePage.tsx

import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';
import Footer from '../components/Footer';
import Skills from '../components/Skills'; 
import About from '../components/About';
import Contact from '../components/Contact';
import LoopSection from '../components/LoopSection.tsx';

interface HomePageProps {
  playHero: boolean; // 🔥 recibimos la prop desde App.tsx
}

const HomePage: React.FC<HomePageProps> = ({ playHero }) => {
  const location = useLocation();
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions: ISourceOptions = useMemo(() => ({
    background: {
      color: { value: 'transparent' },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
      },
      modes: {
        grab: { distance: 150, links: { opacity: 0.5 } },
      },
    },
    particles: {
      color: { value: '#ffffff' },
      links: {
        color: '#ffffff',
        distance: 150,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: { default: 'bounce' },
        random: true,
        speed: 0.5,
        straight: false,
      },
      number: {
        density: { enable: true },
        value: 150,
      },
      opacity: { value: 0.2 },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 2 } },
    },
    detectRetina: true,
  }), []);
  
  useGSAP(() => {
    if(!init) return;
    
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

    if (location.hash === '#proyectos' && tl.scrollTrigger) {
      tl.scrollTrigger.scroll(tl.scrollTrigger.end);
    }
  }, [location, init]);
  
  if (!init) {
    return null;
  }

  return (
    <>
      <Particles id="tsparticles" options={particlesOptions} />

      {/* 🔥 Hero recibe la prop para animarse solo después del loader */}
      <Hero play={playHero} /> 

      <ProjectList />
      <Skills />
      <Contact />
      <About />
      <LoopSection />
      <Footer />
    </>
  );
};

export default HomePage;


