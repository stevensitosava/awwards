// src/components/ScrollToTop.tsx

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Si hay un ancla (hash) en la URL
    if (hash) {
      // Usamos un pequeño retraso. Esto le da tiempo a la página y a GSAP
      // para que se carguen antes de intentar hacer el scroll.
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // 100 milisegundos es suficiente

      // Limpiamos el temporizador si el componente se desmonta
      return () => clearTimeout(timer);
    } else {
      // Si no hay ancla, simplemente vamos al inicio de la página
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]); // Se ejecuta cada vez que cambia la ruta o el ancla

  return null; // Este componente no renderiza nada
};

export default ScrollToTop;