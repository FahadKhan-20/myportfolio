import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const coreSkills = [
  { name: 'Frontend Eng.', level: 95, color: 'var(--accent-color)' },
  { name: 'Backend Eng.', level: 90, color: 'var(--accent-color)' },
  { name: 'Mobile App Dev', level: 85, color: 'var(--accent-color)' },
  { name: 'AI Engineer', level: 92, color: 'var(--accent-color)' },
];

const secondarySkills = [
  { name: 'Maths & Statistics', level: 88 },
  { name: 'LLMs & Python AI', level: 90 },
  { name: 'Database & SQL (Supabase)', level: 82 },
  { name: 'Git & Collaboration', level: 92 },
];

export default function SkillsSection() {
  const circ = 2 * Math.PI * 50; // Circumference of radius 50 = ~314.16

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-[var(--accent-color)] text-sm font-semibold uppercase tracking-widest mb-2 font-mono">
            03 / CAPABILITIES
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            MY SKILLS
          </h2>
          <div className="h-1 w-20 bg-[var(--accent-color)] mt-4 rounded-full" />
        </div>

        {/* Core Skills (Radial Wheels) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {coreSkills.map((skill) => (
            <div key={skill.name} className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center space-y-4">
              
              {/* Radial SVG Circle Container */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track Circle */}
                  <circle
                    cx="64"
                    cy="64"
                    r="50"
                    fill="transparent"
                    stroke="rgba(255,255,255,0.03)"
                    strokeWidth="8"
                  />
                  {/* Active Circle */}
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="50"
                    fill="transparent"
                    stroke={skill.color}
                    strokeWidth="8"
                    strokeDasharray={circ}
                    initial={{ strokeDashoffset: circ }}
                    whileInView={{ strokeDashoffset: circ * (1 - skill.level / 100) }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.1 }}
                  />
                </svg>
                {/* Numeric indicator inside */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white">{skill.level}%</span>
                </div>
              </div>

              {/* Label */}
              <span className="text-sm font-bold text-gray-300 tracking-wide uppercase text-center font-sans">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Secondary Skills (Horizontal Progress Bars) */}
        <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-3xl border border-white/5 space-y-8">
          <div className="flex items-center space-x-3 text-left border-b border-white/5 pb-4 mb-4">
            <Award className="w-6 h-6 text-[var(--accent-color)]" />
            <h3 className="text-xl font-bold text-white tracking-wide">Professional Competency</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {secondarySkills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-gray-300">{skill.name}</span>
                  <span className="font-mono text-[var(--accent-color)] font-bold">{skill.level}%</span>
                </div>

                {/* Progress Bar Track */}
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[var(--accent-color)] rounded-full"
                    style={{
                      boxShadow: '0 0 10px var(--accent-color-glow)'
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
