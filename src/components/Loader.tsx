// src/components/Loader.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import './Loader.css';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const title = "WELCOME TO...";

  useGSAP(() => {
    const chars = gsap.utils.toArray<HTMLElement>('.loader-char');

    // --- LA NUEVA LÍNEA DE TIEMPO CINEMÁTICA ---
    const tl = gsap.timeline({
      // El onComplete ahora se llama al final de esta secuencia más larga
      onComplete: () => {
        gsap.to('.loader-container', {
          opacity: 0,
          duration: 0.5,
          ease: 'power1.in',
          onComplete: onComplete,
        });
      },
    });

    // 1. Reensamblaje 3D
    tl.from(chars, {
      opacity: 0,
      scale: 0,
      x: () => gsap.utils.random(-500, 500),
      y: () => gsap.utils.random(-500, 500),
      z: () => gsap.utils.random(-1000, 1000), // Profundidad 3D
      rotationX: () => gsap.utils.random(-720, 720), // Rotación 3D
      rotationY: () => gsap.utils.random(-720, 720),
      duration: 2,
      ease: 'power3.out',
      stagger: 0.05,
    })
    // 2. Pulso de Energía
    .to(chars, {
      textShadow: '0 0 30px rgba(255, 255, 255, 0.9)',
      duration: 0.5,
      repeat: 2,
      yoyo: true,
      ease: 'power2.inOut'
    }, '-=0.5')
    // 3. Explosión Final
    .to(chars, {
      opacity: 0,
      scale: 0,
      x: () => gsap.utils.random(-300, 300),
      y: () => gsap.utils.random(-300, 300),
      rotation: () => gsap.utils.random(-360, 360),
      duration: 1,
      ease: 'power2.in',
      stagger: 0.03,
      delay: 0.5, // Una pausa dramática antes de la explosión
    });

  }, []);

  return (
    <div className="loader-container">
      <h1 className="loader-title">
        {title.split('').map((char, index) => (
          <span className="loader-char" key={index}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
    </div>
  );
};

export default Loader;