import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Briefcase } from 'lucide-react';

const stats = [
  { icon: GraduationCap, title: 'Education', desc: 'B.Tech in AI & DS (2022 - 2026)' },
  { icon: Award, title: 'CGPA', desc: '6.7 - QIS College' },
  { icon: Briefcase, title: 'Core Projects', desc: 'AI System & Data Analysis' },
  { icon: MapPin, title: 'Location', desc: 'Hyderabad, Telangana' }
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="relative py-24 md:py-32 bg-luxury-bg border-b border-luxury-border">
      {/* Glow Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-luxury-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-xs font-bold tracking-widest text-luxury-blue uppercase mb-3"
          >
            Get To Know Me
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-sans text-3xl md:text-5xl font-extrabold text-luxury-text tracking-tight"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-1 bg-gradient-to-r from-luxury-blue to-luxury-cyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Avatar with glowing border */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center order-2 lg:order-1"
          >
            <div className="relative group">
              {/* Spinning gradient glow border background */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-luxury-blue to-luxury-cyan opacity-75 blur-md group-hover:opacity-100 group-hover:-inset-2 transition-all duration-500 animate-pulse" />
              
              {/* Picture Frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden bg-luxury-sec border border-luxury-border">
                <img 
                  src="/avatar.jpg" 
                  alt="Vishnu Vardhan Nannamuri" 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Bio & Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 flex flex-col order-1 lg:order-2"
          >
            <motion.h3 
              variants={itemVariants}
              className="font-sans text-xl sm:text-2xl font-bold text-luxury-text mb-4"
            >
              Recent AI & DS Graduate & Aspiring Data Analyst
            </motion.h3>
            
            <motion.p 
              variants={itemVariants}
              className="font-sans text-base text-luxury-muted leading-relaxed mb-6"
            >
              I am Vishnu Vardhan Nannamuri, a recent Artificial Intelligence & Data Science graduate from QIS College of Engineering and Technology. Based in Hyderabad, I have a strong foundation in programming, data structures, and analytical problem-solving.
            </motion.p>
            
            <motion.p 
              variants={itemVariants}
              className="font-sans text-base text-luxury-muted leading-relaxed mb-10"
            >
              With a strong interest in data analytics, machine learning, and business intelligence, I seek entry-level opportunities to apply my knowledge of Python, SQL querying, data processing libraries, and database schemas in dynamic environments.
            </motion.p>

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="p-4 rounded-xl glass-panel glass-panel-hover flex items-start gap-4 transition-all duration-300 group"
                  >
                    <div className="p-2.5 rounded-lg bg-luxury-blue/10 text-luxury-blue group-hover:bg-luxury-blue/20 transition-colors">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-semibold text-luxury-text mb-1">
                        {stat.title}
                      </h4>
                      <p className="font-sans text-xs text-luxury-muted leading-relaxed">
                        {stat.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
