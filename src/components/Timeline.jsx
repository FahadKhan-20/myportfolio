import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'AI & Backend Developer (Internships & Contracts)',
    company: 'AI Solutions & LLM Workspaces',
    period: '2024 - Present',
    description: 'Developing custom backend workflows, working extensively with LLMs, prompt engineering, and Python-based AI agents. Architecting API endpoints and server-side logic.',
    type: 'work',
  },
  {
    id: 2,
    role: 'Full-Stack & Mobile Developer (Freelance)',
    company: 'Self-Employed',
    period: '2023 - 2024',
    description: 'Built cross-platform mobile apps and high-fidelity web spreadsheets like Excel Pro. Focused on state management, responsive styling, and fast canvas drawing algorithms.',
    type: 'work',
  },
  {
    id: 3,
    role: 'Bachelor of Technology (AIML)',
    company: 'Bangalore Engineering College',
    period: '2023 - 2027',
    description: 'Pursuing specialization in Artificial Intelligence and Machine Learning. Building projects in computer vision, deep learning, mathematical modeling, and core software engineering.',
    type: 'education',
  },
];

export default function Timeline() {
  const containerRef = useRef(null);
  
  // Track scroll position of this container to animate the progress line height
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" ref={containerRef} className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col mb-20 text-left">
          <span className="text-[var(--accent-color)] text-sm font-semibold uppercase tracking-widest mb-2 font-mono">
            04 / JOURNEY
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            EXPERIENCE & TIMELINE
          </h2>
          <div className="h-1 w-20 bg-[var(--accent-color)] mt-4 rounded-full" />
        </div>

        {/* Timeline body */}
        <div className="relative">
          
          {/* Background Track Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />
          
          {/* Animated Scroll Progress Line */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--accent-color)] origin-top -translate-x-1/2"
            style={{ 
              scaleY,
              boxShadow: '0 0 10px var(--accent-color)'
            }}
          />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={exp.id} 
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left/Right Card Spacer on Desktop */}
                  <div className="w-full md:w-1/2" />

                  {/* Icon Node in the Center line */}
                  <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-black border-[2.5px] border-white/10 flex items-center justify-center text-white"
                      whileInView={{
                        borderColor: 'var(--accent-color)',
                        boxShadow: '0 0 12px var(--accent-color-glow)'
                      }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      {exp.type === 'work' ? (
                        <Briefcase className="w-4.5 h-4.5" />
                      ) : (
                        <GraduationCap className="w-4.5 h-4.5" />
                      )}
                    </motion.div>
                  </div>

                  {/* Card Content block */}
                  <motion.div 
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10"
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                  >
                    <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 text-left relative">
                      
                      {/* Date Indicator badge */}
                      <div className="flex items-center space-x-2 text-xs font-mono text-[var(--accent-color)] font-semibold mb-3">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>

                      {/* Header */}
                      <h3 className="text-xl font-bold text-white tracking-wide">{exp.role}</h3>
                      <h4 className="text-sm font-semibold text-gray-400 mt-1 mb-4">{exp.company}</h4>

                      {/* Body Description */}
                      <p className="text-sm text-gray-400 font-light leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Corner subtle triangle pointer for desktop */}
                      <div 
                        className={`hidden md:block absolute top-4 w-3 h-3 rotate-45 bg-[rgba(10,10,18,0.6)] border-t border-l border-white/5 ${
                          isEven 
                            ? '-left-1.5 border-t-0 border-l-0 border-b border-r' 
                            : '-right-1.5'
                        }`}
                        style={{
                          borderColor: 'rgba(255, 255, 255, 0.05)'
                        }}
                      />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
