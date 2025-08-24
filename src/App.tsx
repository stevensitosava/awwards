// src/App.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HomePage from './pages/HomePage';
import ScrollToTop from './components/ScrollToTop';

import Header from './components/Header';

import CustomCursor from './components/CustomCursor';
import { useCustomCursor } from './hooks/useCustomCursor';


gsap.registerPlugin(ScrollTrigger);

function App() {
  useCustomCursor();
  return (
    <Router>
      <CustomCursor />
      <ScrollToTop />
      <Header /> 
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;