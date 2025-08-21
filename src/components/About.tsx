// src/components/About.tsx

import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  useGSAP(() => {
    const section = document.querySelector('.about-section');
    const paragraphs = gsap.utils.toArray<HTMLElement>('.about-bio');
    const photo = document.querySelector('.about-image-column');
    if (!section || paragraphs.length === 0 || !photo) return;

    // A timeline for the entire section's animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'bottom 80%', // The animation happens as you scroll through the section
        scrub: 1, // Connects the animation directly to the scrollbar
      }
    });

    // Animate the photo and paragraphs
    tl.from(photo, {
      opacity: 0,
      scale: 0.9,
      ease: 'power2.out',
    })
    .from(paragraphs, {
      opacity: 0,
      y: 50,
      stagger: 0.2, // Each paragraph animates one after the other
      ease: 'power2.out',
    }, '-=0.3'); // Start this animation slightly before the photo finishes

  }, []);

  return (
    <section id="sobre-mi" className="about-section">
      <div className="about-content-wrapper">
        <div className="about-image-column">
          <img src="/./me.webp" alt="Retrato de Steven Dev" className="about-photo" />
        </div>
        
        <div className="about-text-column">
          <h2 className="section-title-about">Sobre Mí</h2>
          {/* New Text Content */}
          <p className="about-bio">
            Tengo experiencia trabajando tanto en el backend como en el frontend, principalmente usando Python. Poseo conocimientos en bases de datos, JavaScript, frameworks y tanto en el consumo como en la creación de APIs. También he trabajado con herramientas y librerías complementarias como Node.js, Express, Flask, Bootstrap y Tailwind.
          </p>
          <p className="about-bio">
            Soy hablante nativo de español, con fluidez en inglés y papiamentu. Cuando no estoy familiarizado con una tecnología, encuentro rápidamente la mejor manera de aprenderla. Me apasiona aprender y aplicar lo que sé en proyectos que disfruto, especialmente en el desarrollo.
          </p>
          <p className="about-bio">
            Disfruto escribiendo código limpio, colaborando en equipos y aportando soluciones efectivas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;