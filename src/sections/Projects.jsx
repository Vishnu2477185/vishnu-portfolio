import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const GithubIcon = ({ size = 16, className = "" }) => (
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

const projects = [
  {
    title: 'Multimodal AI Interview Evaluation & Analytics System',
    timeline: 'Jan 2025 – Apr 2025',
    type: 'Personal Project',
    desc: 'Developed a Python-based system to collect, analyze, and score candidate interview data. Designed and implemented a structured SQL database schema for evaluation metrics. Performed feature engineering using Pandas and NumPy to build custom scoring algorithms and generated analytical hiring reports.',
    tags: ['Python', 'SQL', 'Pandas', 'NumPy', 'Analytics'],
    image: '/project_ai.png',
    github: 'https://github.com/Vishnu2477185'
  },
  {
    title: 'Sales Data Analysis using Python & SQL',
    timeline: 'Analytics Project',
    type: 'Data Project',
    desc: 'Analyzed large transactional sales datasets to identify customer purchasing patterns and revenue trends. Performed exploratory data analysis (EDA) and statistical summaries. Wrote optimized SQL queries for aggregations, business metrics, and created visualizations to communicate insights.',
    tags: ['Python', 'SQL', 'EDA', 'Matplotlib', 'Seaborn'],
    image: '/project_analytics.png',
    github: 'https://github.com/Vishnu2477185'
  },
  {
    title: 'Customer Churn Analysis',
    timeline: 'Analytics Project',
    type: 'Data Project',
    desc: 'Analyzed customer behavior datasets to identify key factors influencing customer churn. Performed data cleaning, transformation, and feature analysis using Pandas. Built visualizations to highlight churn patterns and provided actionable customer retention recommendations.',
    tags: ['Python', 'Pandas', 'Data Cleaning', 'Data Visualization'],
    image: '/project_webapp.png',
    github: 'https://github.com/Vishnu2477185'
  }
];

function ProjectCard({ project, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [8, -8]);
  const rotateY = useTransform(x, [-150, 150], [-8, 8]);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col rounded-2xl glass-panel glass-panel-hover overflow-hidden group shadow-md"
    >
      <div 
        style={{ transform: 'translateZ(20px)' }}
        className="absolute -inset-px bg-gradient-to-r from-luxury-blue/10 to-luxury-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none z-0" 
      />

      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-luxury-border z-10">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-sec/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Project Type Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-luxury-bg/90 border border-luxury-border backdrop-blur-md">
          <span className="font-sans text-[10px] font-bold tracking-wider text-luxury-cyan uppercase">
            {project.type}
          </span>
        </div>
      </div>

      <div 
        style={{ transform: 'translateZ(30px)' }}
        className="relative p-6 flex flex-col flex-1 z-20"
      >
        <div className="flex items-center justify-between gap-4 mb-3">
          <h3 className="font-sans text-lg md:text-xl font-bold text-luxury-text group-hover:text-luxury-cyan transition-colors">
            {project.title}
          </h3>
        </div>
        <p className="font-sans text-[11px] font-semibold text-luxury-cyan uppercase tracking-wider mb-3">
          {project.timeline}
        </p>

        <p className="font-sans text-xs md:text-sm text-luxury-muted leading-relaxed mb-6 flex-1">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="font-sans text-[10px] font-semibold px-2.5 py-1 rounded-full bg-luxury-sec/60 border border-luxury-border text-luxury-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold tracking-wider text-white bg-gradient-to-r from-luxury-blue to-luxury-cyan hover:scale-105 hover:brightness-110 px-5 py-3 rounded-xl transition-all duration-300 w-full justify-center"
          >
            <GithubIcon size={14} />
            VIEW SOURCE CODE
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-luxury-bg border-b border-luxury-border">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-luxury-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-xs font-bold tracking-widest text-luxury-blue uppercase mb-3">
            Portfolio Work & Implementations
          </p>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-luxury-text tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 bg-gradient-to-r from-luxury-blue to-luxury-cyan mx-auto mt-4 rounded-full w-20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
