// src/pages/Home.tsx

import React from 'react';
import Hero from '../components/Hero';
import ProjectList from '../components/ProjectList';
import './Home.css'; // Importaremos un nuevo CSS

const Home: React.FC = () => {
  return (
    // Usaremos un div contenedor para apilar nuestras secciones
    <div className="home-container">
      <Hero play={true} />
      <ProjectList />
    </div>
  );
};

export default Home;