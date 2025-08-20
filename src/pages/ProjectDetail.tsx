// src/pages/ProjectDetail.tsx

import React from 'react';
import { useParams, Link } from 'react-router-dom'; // Usamos el Link estándar
import { projectsData } from '../data/projects';
import './ProjectDetail.css';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find(p => p.id === Number(id));

  if (!project) {
    return (
      <div className="project-detail-container">
        <h1>Proyecto no encontrado</h1>
        <Link to="/#proyectos" className="back-link">← Volver a Proyectos</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-container">
      <header className="project-detail-header">
        <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-category">{project.category}</p>
      </header>
      <img src={project.imageUrl} alt={project.title} className="project-detail-image" />
      <div className="project-detail-content">
        <p>{project.description}</p>
        <Link to="/#proyectos" className="back-link">← Volver a Proyectos</Link>
      </div>
    </div>
  );
};

export default ProjectDetail;