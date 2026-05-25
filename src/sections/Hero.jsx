import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { FileText, Mail, ArrowDown } from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';

const roles = ["Artificial Intelligence & Data Science Graduate", "Data Analyst", "Python Programmer"];

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentRole.substring(0, text.length - 1));
        setSpeed(50);
      }, speed);
    } else {
      timer = setTimeout(() => {
        setText(currentRole.substring(0, text.length + 1));
        setSpeed(100);
      }, speed);
    }

    if (!isDeleting && text === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1800); // Pause on complete word
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setSpeed(200); // Pause before starting next word
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, speed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-luxury-bg overflow-hidden px-6 py-20 md:py-32">
      {/* Background Interactive Particles */}
      <ParticleCanvas />

      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-10 md:left-20 w-72 md:w-96 h-72 md:h-96 rounded-full bg-luxury-blue/15 blur-[80px] md:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 md:right-20 w-72 md:w-96 h-72 md:h-96 rounded-full bg-luxury-cyan/15 blur-[80px] md:blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center justify-center">
        
        {/* Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-sec/50 border border-luxury-border mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-luxury-cyan animate-pulse shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
          <span className="font-sans text-xs font-semibold tracking-widest text-luxury-muted uppercase">
            Available For Opportunities
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-luxury-text mb-6"
        >
          Hi, I'm{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-blue to-luxury-cyan relative">
            Vishnu Vardhan Nannamuri
          </span>
        </motion.h1>

        {/* Subtitle / Typing Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-10 mb-12 flex items-center justify-center"
        >
          <p className="font-sans text-lg sm:text-2xl text-luxury-muted font-medium">
            I am a <span className="text-luxury-text border-r-2 border-luxury-blue pr-1 py-0.5 animate-pulse font-semibold">{text}</span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <a
            href="/Vishnu_Vardhan_Resume.pdf"
            download="Vishnu_Vardhan_Resume.pdf"
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 font-sans font-bold text-sm tracking-wider text-white rounded-xl bg-gradient-to-r from-luxury-blue to-luxury-cyan shadow-lg shadow-luxury-blue/20 hover:scale-105 hover:brightness-110 transition-all duration-300 group"
          >
            <FileText size={18} className="group-hover:rotate-6 transition-transform" />
            DOWNLOAD RESUME
          </a>
          
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=nannamuri.vishnu@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 font-sans font-bold text-sm tracking-wider text-luxury-text rounded-xl bg-luxury-sec/60 border border-luxury-border hover:bg-luxury-sec hover:border-luxury-blue/40 hover:scale-105 hover:shadow-md transition-all duration-300 cursor-pointer group"
          >
            <Mail size={18} className="group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
            CONTACT ME
          </a>
        </motion.div>



      </div>
    </section>
  );
}
