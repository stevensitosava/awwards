// src/components/LoopSection.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LoopSection.css';

gsap.registerPlugin(ScrollTrigger);

const LoopSection: React.FC = () => {
  useGSAP(() => {
    const section = document.querySelector('.loop-section');
    if (!section) return;

    gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: 'top top',
        end: '+=1500',
        scrub: 1,
      },
      // --- LA LÓGICA DE TRANSICIÓN MEJORADA ---
      onComplete: () => {
        // 1. Fundido a negro
        gsap.to('.transition-panel', {
          opacity: 1,
          duration: 0.5,
          onComplete: () => {
            // 2. Salto instantáneo a la parte superior
            window.scrollTo(0, 0);
            // 3. Fundido de salida para revelar el Hero
            gsap.to('.transition-panel', {
              opacity: 0,
              duration: 0.5,
              delay: 0.0, // Una pequeña pausa antes de revelar
            });
          }
        });
      }
    })
    .to('.white-dot', {
      scale: 200,
      ease: 'power2.in',
    });
      
  }, []);

  return (
    <section className="loop-section">
      <div className="white-dot"></div>
      <div className="transition-panel"></div>
    </section>
  );
};

export default LoopSection;