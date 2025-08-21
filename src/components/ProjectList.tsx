// src/components/ProjectList.tsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { projectsData } from '../data/projects';
import './ProjectList.css';

gsap.registerPlugin(ScrollTrigger);

const ProjectList: React.FC = () => {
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
        grab: { distance: 120, links: { opacity: 0.3 } },
      },
    },
    particles: {
      color: { value: '#ffffff' },
      links: {
        color: '#ffffff',
        distance: 120,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: 'none',
        enable: true,
        outModes: { default: 'bounce' },
        random: true,
        speed: 0.3,
        straight: false,
      },
      number: {
        density: { enable: true },
        value: 80,
      },
      opacity: { value: 0.15 },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 2 } },
    },
    detectRetina: true,
  }), []);

 useGSAP(() => {
    // Title animation
    gsap.from('.section-title', {
      opacity: 0,
      y: 50,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.project-list-container',
        start: 'top 100%', // <-- CAMBIO: Empieza mucho antes
        end: 'top 60%',   // <-- CAMBIO: Ajustado para la nueva posición
        scrub: 1,
      }
    });

    // Item Animation
    const items = gsap.utils.toArray<HTMLElement>('.project-item');
    items.forEach((item, index) => {
      const title = item.querySelector('.project-title');
      const image = item.querySelector('.project-image-container');
      const category = item.querySelector('.project-category');
      const description = item.querySelector('.project-description');
      const isReversed = index % 2 !== 0;

      gsap.set([image, title, category, description], { opacity: 0 });
      gsap.set(image, { x: isReversed ? 100 : -100 });
      gsap.set([title, category, description], { x: isReversed ? -100 : 100 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 100%', // <-- CAMBIO: Empieza mucho antes
          end: 'top 60%',   // <-- CAMBIO: Ajustado para la nueva posición
          scrub: 0.5,
        }
      });

      tl.to(title, {
        opacity: 1,
        x: 0,
        ease: 'power2.out',
      })
      .to([image, category, description], {
        opacity: 1,
        x: 0,
        ease: 'power2.out',
        stagger: 0.1,
      }, '-=0.3');
    });
  }, []);

  return (
    <section id="proyectos" className="project-list-container">
      {init && (
        <Particles
          id="tsparticles-projects"
          options={particlesOptions}
        />
      )}
      <h2 className="section-title">Proyectos</h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <Link to={`/project/${project.id}`} key={project.id} className="project-item-link">
            <div className="project-item">
              <div className="project-image-container">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="project-image"
                  loading="lazy"
                />
              </div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">
                  {project.title}
                  <span className="arrow">→</span>
                </h3>
                <p className="project-description">{project.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectList;
