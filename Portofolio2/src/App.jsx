import React, { useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import CV from './components/CV';

import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize locomotive scroll (v5 uses Lenis under the hood)
    let locomotiveScroll;
    try {
      locomotiveScroll = new LocomotiveScroll({
        lenisOptions: {
          smoothTouch: true
        }
      });
    } catch (e) {
      console.warn("Locomotive Scroll initialization failed", e);
    }

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (locomotiveScroll) locomotiveScroll.destroy();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      <CustomCursor />
      <Navbar />
      <main ref={containerRef} style={{ background: 'var(--bg-dark)' }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
        <CV />

        {/* Simple Footer built-in */}
        <footer
          style={{
            padding: '40px 0',
            textAlign: 'center',
            color: 'var(--text-muted)',
            borderTop: '1px solid var(--glass-border)',
            background: 'var(--bg-darker)'
          }}
        >
          <p>© {new Date().getFullYear()} Sumesh Gupta. Designed with ✨</p>
        </footer>
      </main>
    </>
  );
}

export default App;
