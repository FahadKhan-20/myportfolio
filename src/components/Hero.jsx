import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import TalkingPhoto from './TalkingPhoto';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 18 },
    },
  };

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', targetId);
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 md:py-24 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Copy (Text Content) - 7 Columns on Desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 md:space-y-8 order-2 lg:order-1"
        >
          {/* Tagline Badge */}
          <motion.div variants={itemVariants} className="inline-flex">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-white/5 border border-white/10 text-gray-300">
              AVAILABLE FOR HIRE
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.05]"
          >
            I build digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-color)] to-purple-400">
              experiences
            </span> that <br />
            feel alive.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed font-light"
          >
            I am <strong className="text-white font-medium">Fahad Ali Khan</strong>, an AI Engineer, Backend Developer, and Mobile App Developer specializing in LLMs, Python AI solutions, and highly interactive applications.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-semibold bg-[var(--accent-color)] text-black transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_var(--accent-color-glow)] hover-target"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 hover:border-[var(--accent-color-border)] hover-target"
            >
              <span>Get In Touch</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Visuals (Talking Photo) - 5 Columns on Desktop */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <TalkingPhoto />
        </div>
      </div>
    </section>
  );
}
