// src/components/LoopSection.tsx
import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LoopSection.css';

gsap.registerPlugin(ScrollTrigger);

const messages = [
  "🚀 Power your project",
  "💻 Web development pro",
  "🎯 Ideas + results",
  "✨ Your vision in code",
  "🔥 Your project, my focus",
  "📩 Contact me today",
  "🎉 Thank you for visiting",
  "⬇️ Keep scrolling"
];

const LoopSection: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = document.querySelector('.loop-section');
    if (!section || !dotRef.current) return;

    const words = dotRef.current.querySelectorAll('.word');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: 'top top',
        end: '+=1000',
        scrub: 1,
      },
      onComplete: () => {
        gsap.to('.transition-panel', {
          opacity: 1,
          duration: 0.5,
          onComplete: () => {
            window.scrollTo(0, 0);
            window.history.replaceState(null, '', '/');
            gsap.to('.transition-panel', { opacity: 0, duration: 0.2 });
          },
        });
      },
    });

    // 1️⃣ Escalamos solo el fondo
    tl.to(dotRef.current.querySelector('.circle-bg'), {
      scale: 40,
      ease: 'power2.out',
      duration: 1,
    }, 0);

    // 2️⃣ Aparecen las palabras cuando el círculo ya es visible
    words.forEach((word, i) => {
  const angle = (i / words.length) * Math.PI * 2;
  const radius = 120;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  tl.fromTo(
    word,
    { opacity: 0, x: 0, y: 0, scale: 0.8 },
    { opacity: 1, x, y, scale: 1, duration: 1.2, ease: "back.out(2)" },
    1 + i * 0.6 // 🔑 más espacio entre cada palabra
  );

  tl.to(
    word,
    { opacity: 0, duration: 1 }, // 🔑 se desvanecen más suave
    4 + i * 0.9 // 🔑 aparecen antes de desaparecer
  );
});

    // 3️⃣ El círculo llena toda la pantalla
    tl.to(dotRef.current.querySelector('.circle-bg'), {
      scale: 200,
      ease: 'power2.in',
      duration: 2,
    }, "+=1");
  }, []);

  return (
    <section className="loop-section">
      <div className="white-dot" ref={dotRef}>
        <div className="circle-bg"></div>
        <div className="words-container">
          {messages.map((msg, i) => (
            <span key={i} className="word">{msg}</span>
          ))}
        </div>
      </div>
      <div className="transition-panel"></div>
    </section>
  );
};

export default LoopSection;



