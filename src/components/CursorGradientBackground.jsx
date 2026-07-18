import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGradientBackground() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Mouse coords for the trailing radial glow spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for a magnetic/lag follow effect
  const springConfig = { stiffness: 80, damping: 30, mass: 0.8 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check user preference for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);

    // Track mouse movement
    const handleMouseMove = (e) => {
      if (mediaQuery.matches) return;

      const x = e.clientX;
      const y = e.clientY;
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Calculate coordinates as percentages
      const pctX = Math.round((x / width) * 100);
      const pctY = Math.round((y / height) * 100);

      // Set global custom properties for CSS
      document.documentElement.style.setProperty('--mouse-x', `${pctX}%`);
      document.documentElement.style.setProperty('--mouse-y', `${pctY}%`);

      // Color mapping: X coordinate maps to Hue (0-360), Y coordinate maps to Saturation (70-95%)
      const hue = Math.round((x / width) * 360);
      const saturation = 70 + Math.round((y / height) * 25); // Range: 70% to 95%
      
      document.documentElement.style.setProperty('--accent-hue', hue.toString());
      document.documentElement.style.setProperty('--accent-sat', `${saturation}%`);

      // Update Framer Motion motion values for the spotlight
      mouseX.set(x);
      mouseY.set(y);
    };

    // Touch support for mobile devices
    const handleTouchMove = (e) => {
      if (mediaQuery.matches || e.touches.length === 0) return;
      const touch = e.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;
      const width = window.innerWidth;
      const height = window.innerHeight;

      const pctX = Math.round((x / width) * 100);
      const pctY = Math.round((y / height) * 100);

      document.documentElement.style.setProperty('--mouse-x', `${pctX}%`);
      document.documentElement.style.setProperty('--mouse-y', `${pctY}%`);

      const hue = Math.round((x / width) * 360);
      const saturation = 70 + Math.round((y / height) * 25);
      
      document.documentElement.style.setProperty('--accent-hue', hue.toString());
      document.documentElement.style.setProperty('--accent-sat', `${saturation}%`);

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base Dark mesh gradient background */}
      <div className="absolute inset-0 bg-[#050508]" />

      {/* Grid pattern overlay for tech aesthetic */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Dynamic glow mesh that trails the cursor */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute rounded-full filter blur-[150px] pointer-events-none opacity-45"
          style={{
            x: glowX,
            y: glowY,
            left: -250,
            top: -250,
            width: 500,
            height: 500,
            background: 'radial-gradient(circle, var(--accent-color) 0%, rgba(0,0,0,0) 70%)',
          }}
        />
      )}

      {/* Ambient static color spots for depth */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-purple-900/10 filter blur-[100px]" />
      <div className="absolute bottom-[30%] right-[10%] w-[450px] h-[450px] rounded-full bg-blue-950/10 filter blur-[120px]" />
    </div>
  );
}
