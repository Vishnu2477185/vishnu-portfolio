import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Experience', to: 'experience' },
  { name: 'Contact', to: 'contact' }
];

export default function Navbar({ theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Scroll progress bar configuration
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-luxury-blue to-luxury-cyan z-50 origin-left"
        style={{ scaleX }}
      />

      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'py-4 bg-luxury-bg/85 backdrop-blur-md border-b border-luxury-border shadow-lg' 
          : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="home" smooth={true} duration={500} offset={-80} className="cursor-pointer group">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-luxury-blue to-luxury-cyan flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-luxury-blue/20">
                V
              </div>
              <span className="font-sans font-bold text-lg tracking-wider text-luxury-text group-hover:text-luxury-cyan transition-colors">
                Vishnu Vardhan <span className="text-luxury-cyan font-light">Nannamuri</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <motion.ul 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-8"
            >
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    activeClass="text-luxury-blue border-b-2 border-luxury-blue"
                    className="cursor-pointer font-sans text-sm text-luxury-muted hover:text-luxury-text font-medium py-1 px-0.5 border-b-2 border-transparent transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </motion.ul>

            {/* Theme Toggle Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onClick={toggleTheme}
              className="relative w-14 h-8 rounded-full bg-luxury-sec/60 border border-luxury-border flex items-center p-1 cursor-pointer outline-none hover:border-luxury-blue/30 transition-colors"
              aria-label="Toggle Theme"
            >
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-luxury-blue to-luxury-cyan flex items-center justify-center text-white shadow-md"
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                animate={{ x: theme === 'dark' ? 22 : 0 }}
              >
                {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
              </motion.div>
            </motion.button>

            {/* Resume Button */}
            <motion.a 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              href="/Vishnu_Vardhan_Resume.pdf"
              download="Vishnu_Vardhan_Resume.pdf"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white rounded-full bg-gradient-to-r from-luxury-blue to-luxury-cyan transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-luxury-blue/15"
            >
              Resume <ArrowUpRight size={14} />
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            {/* Theme Toggle for Mobile next to menu button */}
            <button
              onClick={toggleTheme}
              className="relative w-14 h-8 rounded-full bg-luxury-sec/60 border border-luxury-border flex items-center p-1 cursor-pointer outline-none"
              aria-label="Toggle Theme"
            >
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-luxury-blue to-luxury-cyan flex items-center justify-center text-white shadow-md"
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                animate={{ x: theme === 'dark' ? 22 : 0 }}
              >
                {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
              </motion.div>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-luxury-muted hover:text-luxury-text focus:outline-none p-1.5 rounded-lg bg-luxury-sec/60 border border-luxury-border"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-b border-luxury-border bg-luxury-bg/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <ul className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        spy={true}
                        smooth={true}
                        duration={500}
                        offset={-80}
                        activeClass="text-luxury-blue font-semibold border-l-4 border-luxury-blue pl-3"
                        className="block cursor-pointer font-sans text-base text-luxury-muted hover:text-luxury-text py-2 transition-all"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <a 
                  href="/Vishnu_Vardhan_Resume.pdf"
                  download="Vishnu_Vardhan_Resume.pdf"
                  className="flex items-center justify-center gap-2 w-full py-3 font-semibold uppercase tracking-wider text-sm text-white rounded-xl bg-gradient-to-r from-luxury-blue to-luxury-cyan shadow-lg shadow-luxury-blue/15 hover:shadow-luxury-blue/30 transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Download Resume <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
