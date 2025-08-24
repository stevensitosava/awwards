// src/hooks/useCustomCursor.ts
import { useEffect } from 'react';
import gsap from 'gsap';

export const useCustomCursor = () => {
  useEffect(() => {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    if (!cursorDot || !cursorOutline) return;

    const moveCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsap.to(cursorDot, { x: clientX, y: clientY, duration: 0.2, ease: 'power2.out' });
      gsap.to(cursorOutline, { x: clientX, y: clientY, duration: 0.6, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []); // El array vacío asegura que solo se ejecute una vez
};