// src/pages/ProjectDetail.tsx

import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import './ProjectDetail.css';
import gsap from 'gsap';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === Number(id));

  // Refs para animaciones
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && imageRef.current && contentRef.current) {
      const tl = gsap.timeline();
      // Animar el contenedor
      tl.to(containerRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
        // Animar la imagen
        .to(imageRef.current, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, "-=0.3")
        // Animar el contenido
        .to(contentRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3");
    }
  }, []);

  if (!project) {
    return (
      <div className="project-detail-container" ref={containerRef} style={{ opacity: 0, transform: "translateY(50px)" }}>
        <h1>Proyecto no encontrado</h1>
        <Link to="#/proyectos" className="back-link">← Volver a Proyectos</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-container" ref={containerRef} style={{ opacity: 0, transform: "translateY(50px)" }}>
      <header className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-category">{project.category}</p>
      </header>
      <img
        src={project.imageUrl}
        alt={project.title}
        className="project-detail-image"
        ref={imageRef}
        style={{ opacity: 0, transform: "scale(0.95)" }}
      />
      <div className="project-detail-content" ref={contentRef} style={{ opacity: 0, transform: "translateY(30px)" }}>
        <p>{project.description}</p>
        <Link to="/#proyectos" className="back-link">← Volver a Proyectos</Link>
      </div>
    </div>
  );
};

export default ProjectDetail;
