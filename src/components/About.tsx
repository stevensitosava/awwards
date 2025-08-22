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
          <h2 className="section-title-about">About Me</h2>
          {/* New Text Content */}
          <p className="about-bio">
            I have experience working on both backend and frontend, mainly using Python. I have knowledge in databases, JavaScript, frameworks and both consuming and creating APIs. I have also worked with complementary tools and libraries such as Node.js, Express, Flask, Bootstrap and Tailwind.
          </p>
          <p className="about-bio">
            I am a native Spanish speaker, fluent in English and Papiamentu. When I am not familiar with a technology, I quickly find the best way to learn it. I am passionate about learning and applying what I know in projects I enjoy, especially in development.
          </p>
          <p className="about-bio">
            I enjoy writing clean code, collaborating in teams and providing effective solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;