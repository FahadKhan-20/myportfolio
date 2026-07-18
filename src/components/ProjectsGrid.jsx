import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Monitor, Shield, ShoppingBag, Droplet, Grid } from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: 'nexmeet',
    description: 'A Web3-enabled enterprise productivity platform featuring decentralized scheduling, real-time messaging, and multi-user video meetings.',
    icon: <Monitor className="w-10 h-10 text-purple-400" />,
    tags: ['React', 'WebRTC', 'Socket.io', 'TailwindCSS'],
    liveLink: '#',
    githubLink: 'https://github.com/fahad/nexmeet',
    gridClass: 'lg:col-span-8 lg:row-span-1',
    meshBg: 'linear-gradient(135deg, rgba(88, 28, 135, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
  },
  {
    id: 2,
    title: 'Drowsiness Detection',
    description: 'Real-time computer vision system built to detect driver fatigue using facial landmark analysis and CNNs.',
    icon: <Shield className="w-10 h-10 text-red-400" />,
    tags: ['Python', 'OpenCV', 'TensorFlow', 'Keras'],
    liveLink: '#',
    githubLink: 'https://github.com/fahad/drowsiness-detection',
    gridClass: 'lg:col-span-4 lg:row-span-1',
    meshBg: 'linear-gradient(135deg, rgba(153, 27, 27, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
  },
  {
    id: 3,
    title: 'MD FRESH',
    description: 'Premium organic e-commerce experience with Haversine distance calculations, real-time stock toggles, and direct Supabase database integration.',
    icon: <ShoppingBag className="w-10 h-10 text-emerald-400" />,
    tags: ['Next.js', 'Supabase', 'PostgreSQL', 'Framer Motion'],
    liveLink: '#',
    githubLink: 'https://github.com/fahad/fruit-shop-app',
    gridClass: 'lg:col-span-4 lg:row-span-1',
    meshBg: 'linear-gradient(135deg, rgba(6, 95, 70, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
  },
  {
    id: 4,
    title: 'Excel Pro',
    description: 'A high-performance web spreadsheet application inspired by Microsoft Excel, featuring custom formulas, cell formatting, mathematical calculations, and quick canvas grid drawing.',
    icon: <Grid className="w-10 h-10 text-blue-400" />,
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Algorithms'],
    liveLink: '#',
    githubLink: 'https://github.com/fahad/excel-pro',
    gridClass: 'lg:col-span-8 lg:row-span-1',
    meshBg: 'linear-gradient(135deg, rgba(30, 58, 138, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
  },
];

export default function ProjectsGrid() {
  
  // Custom 3D Tilt & Sheen logic
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Calculate rotation angles (max 8 degrees for a premium subtle effect)
    const rotateX = -(y / (box.height / 2)) * 8;
    const rotateY = (x / (box.width / 2)) * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;

    // Calculate mouse percentage inside card for sheen direction
    const sheenX = ((e.clientX - box.left) / box.width) * 100;
    const sheenY = ((e.clientY - box.top) / box.height) * 100;
    card.style.setProperty('--sheen-x', `${sheenX}%`);
    card.style.setProperty('--sheen-y', `${sheenY}%`);
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.setProperty('--sheen-x', '50%');
    card.style.setProperty('--sheen-y', '50%');
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-[var(--accent-color)] text-sm font-semibold uppercase tracking-widest mb-2 font-mono">
            02 / PORTFOLIO
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            SELECTED PROJECTS
          </h2>
          <div className="h-1 w-20 bg-[var(--accent-color)] mt-4 rounded-full" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 auto-rows-min">
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              className={`group relative rounded-3xl overflow-hidden glass-card cursor-pointer ${proj.gridClass}`}
              style={{
                transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.3s ease',
                background: `
                  radial-gradient(circle at var(--sheen-x, 50%) var(--sheen-y, 50%), rgba(255, 255, 255, 0.08) 0%, transparent 60%),
                  ${proj.meshBg}
                `
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
            >
              {/* Card Contents */}
              <div className="p-8 md:p-10 flex flex-col h-full justify-between min-h-[300px]">
                {/* Header info */}
                <div className="flex justify-between items-start">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-[var(--accent-color-border)] group-hover:bg-white/10 transition-colors duration-300">
                    {proj.icon}
                  </div>
                  <div className="flex space-x-2">
                    <a
                      href={proj.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-black/40 border border-white/5 hover:border-[var(--accent-color)] hover:text-white transition-colors duration-300 hover-target"
                      aria-label="View source code on GitHub"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                    <a
                      href={proj.liveLink}
                      className="p-3 rounded-full bg-black/40 border border-white/5 hover:border-[var(--accent-color)] hover:text-white transition-colors duration-300 hover-target"
                      aria-label="View live project"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Body info */}
                <div className="mt-8 text-left space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[var(--accent-color)] transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-gray-400 font-light text-sm md:text-base leading-relaxed">
                    {proj.description}
                  </p>
                  
                  {/* Tags list */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-white/5 border border-white/5 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Glowing decorative indicator */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-color-glow)] rounded-full filter blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
