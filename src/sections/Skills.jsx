import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming & Databases',
    skills: [
      { 
        name: 'Python', 
        level: 80, 
        icon: (
          <svg className="w-10 h-10 text-[#3776AB]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.25.18c.9 0 1.75.07 2.54.21 1.94.33 2.5 1.5 2.5 3.75v2.25h-5.25V7.5h5.25c2.25 0 3.75.56 3.75 2.5v5.25c0 .9-.07 1.75-.21 2.54-.33 1.94-1.5 2.5-3.75 2.5h-2.25v-5.25H16.5v5.25c0 2.25-.56 3.75-2.5 3.75h-5.25c-.9 0-1.75-.07-2.54-.21-1.94-.33-2.5-1.5-2.5-3.75v-2.25h5.25v-1.125H3.75c-2.25 0-3.75-.56-3.75-2.5V8.25c0-.9.07-1.75.21-2.54C.54 3.77 1.71 3.2 3.96 3.2h2.25v5.25H11.5V3.2h-2.25c-1.6 0-3.03.06-4 .21v.06c0-2.25.56-3.75 2.5-3.75h5.25zM9 4.88a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5zm6 14.24a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5z"/>
          </svg>
        )
      },
      { 
        name: 'SQL Querying', 
        level: 70, 
        desc: 'Joins, Subqueries, Aggregations, Window Functions',
        icon: (
          <svg className="w-10 h-10 text-[#00758F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
          </svg>
        )
      }
    ]
  },
  {
    title: 'Data Analysis & Visualization',
    skills: [
      { 
        name: 'Pandas & NumPy', 
        level: 88, 
        desc: 'Exploratory Data Analysis (EDA), Data Cleaning, Preprocessing',
        icon: (
          <svg className="w-10 h-10 text-[#150458]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="3" y1="15" x2="21" y2="15" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <line x1="15" y1="3" x2="15" y2="21" />
          </svg>
        )
      },
      { 
        name: 'Matplotlib & Seaborn', 
        level: 82, 
        desc: 'Statistical Plots, Distribution Curves, Data Trends',
        icon: (
          <svg className="w-10 h-10 text-[#FF6F00]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
            <path d="M3 20h18"/>
            <path d="M6 14l6-10 6 6"/>
          </svg>
        )
      }
    ]
  },
  {
    title: 'Tools & Concepts',
    skills: [
      { 
        name: 'Jupyter & VS Code', 
        level: 90, 
        desc: 'Interactive Notebooks, Script Debugging & Writing',
        icon: (
          <svg className="w-10 h-10 text-[#F37626]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        )
      },
      { 
        name: 'Git & GitHub', 
        level: 80, 
        desc: 'Version Control, Collaborative Coding, Repositories',
        icon: (
          <svg className="w-10 h-10 text-[#F0F6FC]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <line x1="6" y1="9" x2="6" y2="15" />
            <path d="M9 18h3a3 3 0 0 0 3-3V9" />
          </svg>
        )
      },
      { 
        name: 'Analytics Concepts', 
        level: 85, 
        desc: 'ETL Pipelines, Data Processing, Statistical Analysis, Data Modeling Basics',
        icon: (
          <svg className="w-10 h-10 text-[#06B6D4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        )
      }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-luxury-sec border-b border-luxury-border">
      {/* Decorative Glow Blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-luxury-cyan/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-xs font-bold tracking-widest text-luxury-blue uppercase mb-3">
            Core Analytical & Technical Focus
          </p>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-luxury-text tracking-tight">
            Skills & Expertise
          </h2>
          <div className="h-1 bg-gradient-to-r from-luxury-blue to-luxury-cyan mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Categories Stack */}
        <div className="flex flex-col gap-14">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx} className="flex flex-col">
              <h3 className="font-sans text-lg font-bold text-luxury-text tracking-wide mb-6 border-l-4 border-luxury-blue pl-3 uppercase">
                {category.title}
              </h3>
              
              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: skillIdx * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="relative group p-6 rounded-2xl glass-panel glass-panel-hover transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between"
                  >
                    {/* Glowing effect inside card */}
                    <div className="absolute -right-20 -top-20 w-40 h-40 bg-luxury-blue/5 rounded-full blur-2xl group-hover:bg-luxury-blue/10 transition-colors pointer-events-none" />

                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 rounded-xl bg-luxury-bg border border-luxury-border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                          {skill.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-sans text-base font-bold text-luxury-text group-hover:text-luxury-cyan transition-colors">
                            {skill.name}
                          </h4>
                        </div>
                        <span className="font-sans text-xs font-semibold text-luxury-muted">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {skill.desc && (
                        <p className="font-sans text-xs text-luxury-muted leading-relaxed mb-6">
                          {skill.desc}
                        </p>
                      )}
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-[5px] w-full bg-luxury-sec rounded-full overflow-hidden mt-auto">
                      {/* Animated Progress indicator */}
                      <motion.div
                        className="h-full bg-gradient-to-r from-luxury-blue to-luxury-cyan rounded-full origin-left"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.level / 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
