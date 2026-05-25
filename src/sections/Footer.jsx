import React from 'react';
import { animateScroll as scroll } from 'react-scroll';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

// Custom SVG Icons to avoid dependency version missing exports
const GithubIcon = ({ size = 18, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = ({ size = 18, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const socials = [
  { icon: GithubIcon, href: 'https://github.com/Vishnu2477185', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/vishnuvardhannannamuri', label: 'LinkedIn' },
  { icon: MailIcon, href: 'https://mail.google.com/mail/?view=cm&fs=1&to=nannamuri.vishnu@gmail.com', label: 'Email' }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 500 });
  };

  return (
    <footer className="relative py-12 md:py-16 bg-luxury-sec border-t border-luxury-border overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-luxury-blue/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center gap-8">
        
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -5 }}
          className="p-3.5 rounded-full bg-luxury-bg border border-luxury-border hover:border-luxury-blue/30 text-luxury-muted hover:text-luxury-blue hover:shadow-md transition-all duration-300"
          aria-label="Back to Top"
        >
          <ArrowUp size={20} />
        </motion.button>

        <div className="flex flex-col items-center text-center">
          <h3 className="font-sans font-bold text-lg tracking-wider text-luxury-text mb-2">
            Vishnu Vardhan <span className="text-luxury-blue font-light">Nannamuri</span>
          </h3>
          <p className="font-sans text-xs text-luxury-muted tracking-wider uppercase font-semibold">
            Artificial Intelligence & Data Science Graduate • Data Analyst
          </p>
        </div>

        <div className="flex items-center gap-6">
          {socials.map((social, i) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={i}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                whileHover={{ scale: 1.15 }}
                className="p-3 rounded-xl bg-luxury-bg border border-luxury-border hover:border-luxury-blue/30 text-luxury-muted hover:text-luxury-blue hover:shadow-md transition-all duration-300"
                aria-label={social.label}
              >
                <Icon size={18} />
              </motion.a>
            );
          })}
        </div>

        <div className="w-full max-w-lg h-[1px] bg-luxury-border" />

        <p className="font-sans text-xs text-luxury-muted tracking-wide text-center">
          © {currentYear} Vishnu Vardhan Nannamuri. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
