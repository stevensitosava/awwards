// src/components/Header.tsx
import React, { useEffect, useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Header.css';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['inicio', 'proyectos', 'skills', 'contacto', 'sobre-mi'] as const;
type SectionId = typeof SECTION_IDS[number];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const observerRef = useRef<IntersectionObserver | null>(null);

  // --- Animación GSAP mostrar/ocultar header ---
  useGSAP(() => {
    const showAnim = gsap.from('.header-container', {
      yPercent: -100,
      paused: true,
      duration: 0.2,
    }).progress(1);

    const trigger = ScrollTrigger.create({
      start: 'top top',
      end: 'max',
      onUpdate: (self) => {
        if (!isMenuOpen) {
          self.direction === -1 ? showAnim.play() : showAnim.reverse();
        }
      },
    });

    return () => trigger.kill();
  }, { dependencies: [isMenuOpen] });

  // --- IntersectionObserver para detectar sección visible ---
  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }

    const update = (id: SectionId) => {
      setActiveSection(id);
      const desired = id === 'inicio' ? '/' : `/#${id}`;
      const current = window.location.pathname + window.location.hash;
      if (current !== desired) {
        window.history.replaceState(null, '', desired);
      }
    };

    const pickVisibleNow = (elements: HTMLElement[]) => {
      if (window.scrollY < 10) {
        update('inicio'); // prioridad al inicio
        return;
      }

      let bestId: SectionId | null = null;
      let bestScore = 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        const top = Math.max(0, rect.top);
        const bottom = Math.min(vh, rect.bottom);
        const visible = Math.max(0, bottom - top);
        const score = visible / Math.max(1, rect.height);
        if (score > bestScore) {
          bestScore = score;
          bestId = el.id as SectionId;
        }
      }

      if (bestId) update(bestId);
    };

    let io: IntersectionObserver | null = null;
    let cancelled = false;
    let retries = 0;

    const setupObserver = () => {
      if (cancelled) return;

      const elements = SECTION_IDS.map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el);

      if (elements.length === 0) {
        if (retries < 60) {
          retries += 1;
          setTimeout(setupObserver, 50);
        }
        return;
      }

      io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (window.scrollY < 10) {
            update('inicio'); // forzamos inicio si estamos en top
          } else if (visible?.target?.id) {
            const id = visible.target.id as SectionId;
            if (id !== activeSection) update(id);
          }
        },
        {
          root: null,
          rootMargin: '0px 0px -50% 0px',
          threshold: [0.1, 0.25, 0.5, 0.75],
        }
      );

      elements.forEach((el) => io!.observe(el));
      observerRef.current = io!;

      requestAnimationFrame(() => pickVisibleNow(elements));
    };

    setupObserver();

    const onScrollTop = () => {
      if (window.scrollY < 10 && activeSection !== 'inicio') update('inicio');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    const onWindowLoad = () => {
      const elements = SECTION_IDS.map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el);
      if (elements.length) pickVisibleNow(elements);
    };
    window.addEventListener('load', onWindowLoad);

    return () => {
      cancelled = true;
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScrollTop);
      window.removeEventListener('load', onWindowLoad);
    };
  }, []);

  // --- Scroll a sección al cargar si hay hash ---
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace('#', ''));
    if (hash && SECTION_IDS.includes(hash as any)) {
      const el = document.getElementById(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'instant', block: 'start' }), 0);
      setActiveSection(hash as SectionId);
      window.history.replaceState(null, '', `/#${hash}`);
    } else {
      setActiveSection('inicio');
      window.history.replaceState(null, '', '/');
    }
  }, []);

  const toggleMenu = () => setIsMenuOpen((v) => !v);
  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
    window.history.replaceState(null, '', id === 'inicio' ? '/' : `/#${id}`);
    closeMenu();
  };

  return (
    <header className="header-container">
      <div className="header-logo">
        <button
          className={activeSection === 'inicio' ? 'active' : ''}
          onClick={() => scrollToSection('inicio')}
        >
          Steven Dev
        </button>
      </div>

      <nav className="header-nav-desktop">
        {SECTION_IDS.filter(id => id !== 'inicio').map((id) => (
          <button
            key={id}
            className={activeSection === id ? 'active' : ''}
            onClick={() => scrollToSection(id)}
          >
            {id === 'sobre-mi' ? 'Sobre Mí' : id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </nav>

      <button
        className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <nav>
          {SECTION_IDS.filter(id => id !== 'inicio').map((id) => (
            <button
              key={id}
              className={activeSection === id ? 'active' : ''}
              onClick={() => scrollToSection(id)}
            >
              {id === 'sobre-mi' ? 'Sobre Mí' : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
