import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Position of the mouse cursor
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring configuration for the trailing ring
  const ringX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.4 });

  useEffect(() => {
    // Check if device is mobile (touch screen) or prefers reduced motion
    const touchQuery = window.matchMedia('(pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    setIsMobile(touchQuery.matches);
    setPrefersReducedMotion(motionQuery.matches);

    if (touchQuery.matches || motionQuery.matches) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e) => {
      // Find closest interactive element
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.hover-target') || 
        target.classList.contains('hoverable') ||
        target.getAttribute('role') === 'button';

      if (isInteractive) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const relatedTarget = e.relatedTarget;
      
      // If we are leaving the interactive element, set isHovered false
      const wasInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.hover-target') || 
        target.classList.contains('hoverable') ||
        target.getAttribute('role') === 'button';

      if (wasInteractive && (!relatedTarget || !relatedTarget.closest(target.tagName.toLowerCase()))) {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [mouseX, mouseY, isVisible]);

  // Do not render custom cursor on mobile/touch devices or if reduced motion is requested
  if (isMobile || prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <>
      {/* Inner Dot - Snaps directly to mouse */}
      <motion.div
        className="custom-cursor"
        style={{
          left: mouseX,
          top: mouseY,
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? 'transparent' : 'var(--accent-color)',
          border: isHovered ? '1.5px solid var(--accent-color)' : 'none',
        }}
      />
      {/* Outer Ring - Trails behind with physics spring */}
      <motion.div
        className="custom-cursor-ring"
        style={{
          left: ringX,
          top: ringY,
          scale: isHovered ? 1.8 : 1,
          borderColor: 'var(--accent-color)',
          backgroundColor: isHovered ? 'var(--accent-color-glow)' : 'transparent',
          boxShadow: isHovered ? '0 0 15px var(--accent-color-glow)' : 'none',
        }}
      />
    </>
  );
}
