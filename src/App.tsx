// src/App.tsx

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HomePage from './pages/HomePage';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import CustomCursor from './components/CustomCursor';
import { useCustomCursor } from './hooks/useCustomCursor';
import Loader from './components/Loader';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useCustomCursor();

  // ✅ Solo mostrar loader si estamos en la raíz
  const isRootPath = window.location.pathname === '/' && window.location.hash === '';
  const [isLoading, setIsLoading] = useState(isRootPath);

  useEffect(() => {
    if (!isRootPath) return; // No hacemos animación si no es la raíz

    const endLoader = () => {
      gsap.to('.loader-container', {
        opacity: 0,
        duration: 1.5,
        onComplete: () => setIsLoading(false),
      });
    };

    const timer = setTimeout(endLoader, 5000); // Duración aproximada de la animación de entrada
    return () => clearTimeout(timer);
  }, [isRootPath]);

  return (
    <>
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      <div
        className="main-content"
        style={{ visibility: isLoading ? 'hidden' : 'visible' }}
      >
        <Router>
          <CustomCursor />
          <ScrollToTop />
          <Header />
          <Routes>
            {/* 🔥 `playHero` solo se activa cuando termina el loader */}
            <Route path="/" element={<HomePage playHero={!isLoading} />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;

