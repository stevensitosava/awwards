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
    const photo = document.querySelector('.about-photo');
    const letters = gsap.utils.toArray<HTMLElement>('.about-letter');
    const words = gsap.utils.toArray<HTMLElement>('.about-word');

    if (!section || paragraphs.length === 0 || !photo) return;

    // Animación de entrada con scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'bottom 80%',
        scrub: 1,
      }
    });

    tl.from(photo, {
      opacity: 0,
      scale: 0.9,
      ease: 'power2.out',
    })
    .from([letters, ...paragraphs], {
      opacity: 0,
      y: 50,
      stagger: 0.05,
      ease: 'power2.out',
    }, '-=0.3');

    // 🎯 Hover en letras del título
    letters.forEach(letter => {
      letter.addEventListener('mouseenter', () => {
        gsap.to(letter, {
          scale: 1.25,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)"
        });
      });
      letter.addEventListener('mouseleave', () => {
        gsap.to(letter, {
          scale: 1,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)"
        });
      });
    });

    // 🎯 Hover en palabras
    words.forEach(word => {
      word.addEventListener('mouseenter', () => {
        gsap.to(word, {
          scale: 1.1,
          duration: 0.3,
          ease: "elastic.out(1, 0.4)"
        });
      });
      word.addEventListener('mouseleave', () => {
        gsap.to(word, {
          scale: 1,
          duration: 0.3,
          ease: "elastic.out(1, 0.4)"
        });
      });
    });

    // 🎯 Imagen con parallax dinámico
    if (photo) {
      photo.addEventListener("mousemove", ((e: MouseEvent) => {
        const rect = photo.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = -((y - centerY) / centerY) * 10;

        gsap.to(photo, {
          rotationY: rotateY,
          rotationX: rotateX,
          scale: 1.05,
          transformPerspective: 1000,
          ease: "power2.out",
          duration: 0.3
        });
      }) as EventListener); // 👈 casting arregla el error

      photo.addEventListener("mouseleave", (() => {
        gsap.to(photo, {
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out"
        });
      }) as EventListener);
    }
  }, []);

  // 👉 función para dividir palabras
  const wrapWords = (text: string) =>
    text.split(" ").map((word, i) => (
      <span key={i} className="about-word">{word}&nbsp;</span>
    ));

  // 👉 función para dividir letras
  const wrapLetters = (text: string) =>
    text.split("").map((char, i) => (
      <span key={i} className="about-letter">{char}</span>
    ));

  return (
    <section id="sobre-mi" className="about-section">
      <div className="about-content-wrapper">
        <div className="about-image-column">
          <img src="/./me.webp" alt="Retrato de Steven Dev" className="about-photo" />
        </div>
        
        <div className="about-text-column">
          <h2 className="section-title-about">
            {wrapLetters("About Me")}
          </h2>

          <p className="about-bio">{wrapWords(
            "I have experience working on both backend and frontend, mainly using Python. I have knowledge in databases, JavaScript, frameworks and both consuming and creating APIs. I have also worked with complementary tools and libraries such as Node.js, Express, Flask, Bootstrap and Tailwind."
          )}</p>

          <p className="about-bio">{wrapWords(
            "I am a native Spanish speaker, fluent in English and Papiamentu. When I am not familiar with a technology, I quickly find the best way to learn it. I am passionate about learning and applying what I know in projects I enjoy, especially in development."
          )}</p>

          <p className="about-bio">{wrapWords(
            "I enjoy writing clean code, collaborating in teams and providing effective solutions."
          )}</p>
        </div>
      </div>
    </section>
  );
};

export default About;

