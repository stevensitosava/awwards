// src/components/ProjectList.tsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { projectsData } from '../data/projects';
import './ProjectList.css';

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
      color: { value: 'transparent' }, // 👈 importante: transparente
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

  return (
    <section id="proyectos" className="project-list-container">
      {/* Partículas en el fondo */}
      {init && (
        <Particles
          id="tsparticles-projects"
          options={particlesOptions}
        />
      )}

      {/* Contenido real */}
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
