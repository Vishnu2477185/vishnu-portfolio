import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, ShieldCheck } from 'lucide-react';

const timelineData = [
  {
    type: 'certification',
    icon: Award,
    title: 'Data Analysis Using Python',
    organization: 'IBM (Professional Certification)',
    date: 'Apr 2025',
    desc: 'Acquired hands-on credentials in using Python scripting libraries like Pandas, NumPy, and statistical plotting tools for structured exploratory data analysis (EDA) and data pipelines.'
  },
  {
    type: 'certification',
    icon: ShieldCheck,
    title: 'Full Stack Development Using Python',
    organization: 'Udemy (Credential)',
    date: '2024',
    desc: 'Completed training covering full-stack application development using Python, managing databases, building APIs, and implementing backend server logic.'
  },
  {
    type: 'education',
    icon: BookOpen,
    title: 'B.Tech in Artificial Intelligence & Data Science',
    organization: 'QIS College of Engineering and Technology, Ongole',
    date: '2022 – 2026',
    desc: 'Studying core Artificial Intelligence and Data Science principles including programming, machine learning, database schemas, SQL querying, data structures, algorithms, and analytical problem-solving. Graduating with a CGPA of 6.7.'
  }
];

function TimelineItem({ item, index }) {
  const Icon = item.icon;
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-16 last:mb-0 w-full ${
      isEven ? 'md:flex-row-reverse' : ''
    }`}>
      
      {/* Central Connector Circle */}
      <div className="absolute left-4 md:left-1/2 top-1 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
          className="w-8 h-8 rounded-full bg-luxury-bg border-2 border-luxury-blue flex items-center justify-center text-luxury-blue shadow-[0_0_12px_rgba(37,99,235,0.25)] hover:scale-115 hover:border-luxury-cyan transition-transform"
        >
          <Icon size={14} />
        </motion.div>
      </div>

      {/* Card Wrapper */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`w-full md:w-[45%] pl-12 md:pl-0 ${
          isEven ? 'md:text-left' : 'md:text-right'
        }`}
      >
        <div className="relative p-6 rounded-2xl glass-panel glass-panel-hover shadow-md group">
          
          {/* Card Hover Gradient Background Glow */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-luxury-blue/5 to-luxury-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Date Tag */}
          <span className="inline-block font-sans text-xs font-semibold px-3 py-1 rounded-full bg-luxury-blue/10 text-luxury-blue mb-4">
            {item.date}
          </span>

          {/* Title */}
          <h3 className="font-sans text-lg font-bold text-luxury-text mb-1 group-hover:text-luxury-blue transition-colors">
            {item.title}
          </h3>

          {/* Organization */}
          <h4 className="font-sans text-sm font-semibold text-luxury-blue mb-4">
            {item.organization}
          </h4>

          {/* Description */}
          <p className={`font-sans text-sm text-luxury-muted leading-relaxed ${
            isEven ? 'text-left' : 'md:text-right text-left'
          }`}>
            {item.desc}
          </p>

          {/* Strong visual validation tags */}
          {item.type === 'education' && (
            <div className={`flex flex-wrap gap-2 mt-4 ${isEven ? 'justify-start' : 'md:justify-end justify-start'}`}>
              <span className="font-sans text-[10px] font-bold px-2 py-0.5 rounded bg-luxury-bg border border-luxury-border text-luxury-blue">
                CGPA: 6.7
              </span>
            </div>
          )}

        </div>
      </motion.div>

      {/* Spacer to align other side */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 bg-luxury-sec border-b border-luxury-border">
      {/* Decorative Glow Blobs */}
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-luxury-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-24">
          <p className="font-sans text-xs font-bold tracking-widest text-luxury-blue uppercase mb-3">
            Education & Certifications
          </p>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-luxury-text tracking-tight">
            Qualifications & Credentials
          </h2>
          <div className="h-1 bg-gradient-to-r from-luxury-blue to-luxury-cyan mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Timeline container */}
        <div className="relative w-full max-w-4xl mx-auto">
          {/* Vertical line through timeline */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-luxury-blue via-luxury-cyan to-transparent z-10" />

          {/* Timeline Nodes */}
          <div className="flex flex-col">
            {timelineData.map((item, idx) => (
              <TimelineItem key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
