import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsData } from '../data/projects';
import './ProjectList.css';

gsap.registerPlugin(ScrollTrigger);

const ProjectList: React.FC = () => {
  useGSAP(() => {
  const section = document.querySelector('.project-list-container');
  const title = document.querySelector('.section-title');
  const items = gsap.utils.toArray<HTMLElement>('.project-item');

  if (!section || !title || items.length === 0) return;

  // --- Animación del título sensible al scroll ---
  const letters = gsap.utils.toArray<HTMLElement>('.section-title span');

  gsap.from(letters, {
    opacity: 0,
    y: 50,
    stagger: 0.05,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: title,
      start: 'top 80%', // comienza antes de que el título aparezca en pantalla
      end: 'top 50%',
      scrub: 1,          // sensible al scroll
    }
  });

  // Hover en letras del título
  letters.forEach(letter => {
    letter.addEventListener('mouseenter', () => {
      gsap.to(letter, { scale: 1.25, duration: 0.4, ease: "elastic.out(1, 0.4)" });
    });
    letter.addEventListener('mouseleave', () => {
      gsap.to(letter, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.4)" });
    });
  });

  // --- Animación de los proyectos ---
  items.forEach((item, index) => {
    const image = item.querySelector('.project-image-container');
    const info = item.querySelector('.project-info');
    const isReversed = index % 2 !== 0;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        end: 'top 30%',
        scrub: 1,
      }
    });

    tl.from(image, { opacity: 0, x: isReversed ? 100 : -100, duration: 1, ease: 'power2.out' })
      .from(info, { opacity: 0, x: isReversed ? -100 : 100, duration: 1, ease: 'power2.out' }, '<');
  });
}, []);

  return (
    <section id="proyectos" className="project-list-container">
      <h2 className="section-title">
        {'Projects'.split('').map((l, i) => <span key={i}>{l}</span>)}
      </h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <a 
            href={project.demoUrl}
            key={project.id} 
            className="project-item-link"
            target="_blank"
            rel="noopener noreferrer"
          >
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
                <div className="project-tech-list">
                  {project.tech.map((techItem) => (
                    <span key={techItem} className="tech-tag">{techItem}</span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectList;
