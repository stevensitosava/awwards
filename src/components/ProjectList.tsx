// src/components/ProjectList.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects'; // Ensure you are using the central data file
import './ProjectList.css';

const ProjectList: React.FC = () => {

  return (
    <section id="proyectos" className="project-list-container">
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
                <h3 className="project-title">{project.title}</h3>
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