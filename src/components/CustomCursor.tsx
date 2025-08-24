// src/components/CustomCursor.tsx
import React from 'react';
import './CustomCursor.css';

const CustomCursor: React.FC = () => {
  return (
    <>
      <div id="cursor-dot"></div>
      <div id="cursor-outline"></div>
    </>
  );
};

export default CustomCursor;