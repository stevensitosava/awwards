// src/components/CustomCursor.tsx

import React from 'react';
import './CustomCursor.css'; // Crearemos este archivo ahora

// Este es el componente visual del cursor
const CustomCursor: React.FC = () => {
  return (
    <>
      <div className="custom-cursor-dot"></div>
      <div className="custom-cursor-outline"></div>
    </>
  );
};

export default CustomCursor;