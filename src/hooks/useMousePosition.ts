// src/hooks/useMousePosition.ts

import { useEffect } from 'react';
import gsap from 'gsap';

export const useMousePosition = () => {
  useEffect(() => {
    const dot = document.querySelector('.custom-cursor-dot');
    const outline = document.querySelector('.custom-cursor-outline');

    if (!dot || !outline) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
      gsap.to(outline, { x: e.clientX, y: e.clientY, duration: 0.3 });
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);
};