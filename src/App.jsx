import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <>
      {/* Premium preloader animation screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <div className="relative min-h-screen bg-luxury-bg text-luxury-text overflow-x-hidden transition-colors duration-400">
          {/* Sticky transparent glassmorphism header navigation with theme switcher */}
          <Navbar theme={theme} setTheme={setTheme} />
          
          {/* Main Sections */}
          <main className="relative z-10 w-full overflow-x-hidden">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          
          {/* Footer containing social links and copyright details */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
