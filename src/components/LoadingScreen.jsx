import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const loadingTexts = [
  'Initializing Experience...',
  'Configuring Design System...',
  'Compiling Premium Modules...',
  'Preparing Interactive Elements...',
  'Rendering Interface...'
];

export default function LoadingScreen({ onComplete }) {
  const [count, setCount] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Increment loading percentage
    const duration = 1600; // Total ms
    const interval = 16;   // Tick rate (~60fps)
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Dynamic text cycle
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 350);

    return () => clearInterval(textInterval);
  }, []);

  useEffect(() => {
    if (count === 100) {
      const exitTimer = setTimeout(() => {
        setShow(false);
        setTimeout(onComplete, 400); // Allow fade out animation to finish
      }, 300);
      return () => clearTimeout(exitTimer);
    }
  }, [count, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-luxury-bg select-none"
        >
          {/* Glowing Ambient Blobs */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-luxury-blue/10 blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-luxury-cyan/10 blur-[100px] animate-pulse [animation-delay:1s]" />

          {/* Central Logo Indicator */}
          <div className="relative flex flex-col items-center">
            {/* Animated Logo Circle */}
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 rounded-full border border-luxury-cyan/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-luxury-blue"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
              <span className="font-sans font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-luxury-blue to-luxury-cyan">
                V
              </span>
            </div>

            {/* Counter */}
            <motion.h1 
              className="font-sans text-5xl font-extrabold tracking-tight text-luxury-text mb-2"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              {Math.round(count)}%
            </motion.h1>

            {/* Status Text */}
            <div className="h-6">
              <motion.p
                key={textIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-sans text-xs tracking-widest text-luxury-muted uppercase font-medium"
              >
                {loadingTexts[textIndex]}
              </motion.p>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="absolute bottom-12 left-0 right-0 max-w-xs mx-auto h-[2px] bg-white/[0.04] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-luxury-blue to-luxury-cyan"
              style={{ width: `${count}%` }}
              transition={{ ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
