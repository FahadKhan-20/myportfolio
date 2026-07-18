import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Compass, Layers, Smartphone, Sparkles, Cpu } from 'lucide-react';

const technologies = [
  { name: 'React', color: 'rgba(56, 189, 248, 0.2)', text: '#38bdf8', x: '10%', y: '15%', delay: 0.1, duration: 6 },
  { name: 'Next.js', color: 'rgba(255, 255, 255, 0.1)', text: '#ffffff', x: '65%', y: '10%', delay: 0.5, duration: 7 },
  { name: 'JavaScript', color: 'rgba(250, 204, 21, 0.2)', text: '#facc15', x: '40%', y: '25%', delay: 0.3, duration: 5.5 },
  { name: 'TypeScript', color: 'rgba(59, 130, 246, 0.2)', text: '#3b82f6', x: '20%', y: '45%', delay: 0.7, duration: 8 },
  { name: 'Tailwind CSS', color: 'rgba(56, 189, 248, 0.15)', text: '#06b6d4', x: '75%', y: '35%', delay: 0.2, duration: 6.5 },
  { name: 'GSAP', color: 'rgba(136, 192, 0, 0.2)', text: '#88c000', x: '50%', y: '50%', delay: 0.9, duration: 7.2 },
  { name: 'Framer Motion', color: 'rgba(236, 72, 153, 0.2)', text: '#ec4899', x: '15%', y: '75%', delay: 0.4, duration: 5.8 },
  { name: 'Node.js', color: 'rgba(34, 197, 94, 0.2)', text: '#22c55e', x: '70%', y: '65%', delay: 0.6, duration: 6.8 },
  { name: 'Three.js / WebGL', color: 'rgba(168, 85, 247, 0.2)', text: '#a855f7', x: '45%', y: '80%', delay: 0.8, duration: 8.5 },
  { name: 'Python', color: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', x: '80%', y: '85%', delay: 1.1, duration: 7.6 },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-[var(--accent-color)] text-sm font-semibold uppercase tracking-widest mb-2 font-mono">
            01 / INSIGHTS
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            ABOUT ME & STACK
          </h2>
          <div className="h-1 w-20 bg-[var(--accent-color)] mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Bio text - Column span 7 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            <motion.div variants={cardVariants} className="glass-card p-8 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center space-x-3 text-[var(--accent-color)]">
                <Sparkles className="w-5 h-5" />
                <h3 className="text-xl font-bold text-white tracking-wide">The Vision</h3>
              </div>
              <p className="text-gray-400 font-light leading-relaxed">
                I operate at the intersection of **design engineering** and **high-performance web technologies**. I believe coding is more than just making components render; it is about creating emotional, immersive journeys that captivate users through visual depth, kinetic typography, and physics-driven micro-interactions.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={cardVariants} className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                <div className="flex items-center space-x-3 text-purple-400">
                  <Code2 className="w-5 h-5" />
                  <h4 className="text-lg font-bold text-white">AI & Backend Dev</h4>
                </div>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Deep experience with Python, LLMs, AI agents, prompt engineering, and building robust, scalable backend API architectures.
                </p>
              </motion.div>

              <motion.div variants={cardVariants} className="glass-card p-6 rounded-2xl border border-white/5 space-y-3">
                <div className="flex items-center space-x-3 text-blue-400">
                  <Cpu className="w-5 h-5" />
                  <h4 className="text-lg font-bold text-white">Frontend & Mobile</h4>
                </div>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Developing fast web applications with React, Next.js, and creating smooth cross-platform mobile app user experiences.
                </p>
              </motion.div>
            </div>

            {/* Quick Details */}
            <motion.div 
              variants={cardVariants} 
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-white/5 text-sm"
            >
              <div>
                <p className="text-gray-500 font-mono text-xs">LOCATION</p>
                <p className="text-gray-200 font-semibold mt-1">Bangalore, India</p>
              </div>
              <div>
                <p className="text-gray-500 font-mono text-xs">EDUCATION</p>
                <p className="text-gray-200 font-semibold mt-1">B.Tech in AIML</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-gray-500 font-mono text-xs">AVAILABILITY</p>
                <p className="text-[var(--accent-color)] font-semibold mt-1">Open for Contracts</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Icon Cloud - Column span 5 */}
          <div className="lg:col-span-5 h-[350px] sm:h-[450px] relative rounded-3xl overflow-hidden glass-card border border-white/5 bg-radial-gradient">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-gray-700/30 text-xs font-mono tracking-widest uppercase">
                TECH SPHERE
              </span>
            </div>

            {/* Floating Tech Clouds */}
            {technologies.map((tech) => (
              <motion.div
                key={tech.name}
                className="absolute px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide border cursor-default select-none shadow-md hover:z-20 hover-target"
                style={{
                  left: tech.x,
                  top: tech.y,
                  backgroundColor: tech.color,
                  borderColor: tech.color.replace('0.2', '0.4').replace('0.15', '0.3'),
                  color: tech.text,
                  boxShadow: `0 4px 15px -3px ${tech.color}`
                }}
                animate={{
                  y: [0, -15, 0],
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: tech.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: tech.delay,
                }}
                whileHover={{
                  scale: 1.15,
                  borderColor: tech.text,
                  boxShadow: `0 0 20px ${tech.color.replace('0.2', '0.6').replace('0.15', '0.5')}`,
                  transition: { duration: 0.2 }
                }}
              >
                {tech.name}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
