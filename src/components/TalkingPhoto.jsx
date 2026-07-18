import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VolumeX, Play } from 'lucide-react';

// Precise subtitle timestamps in seconds decoded from user video recording
const SUBTITLE_TIMELINE = [
  { start: 0.10, end: 0.35, text: "Hie" },
  { start: 0.50, end: 1.40, text: "I'm Fahad Ali Khan." },
  { start: 1.45, end: 2.15, text: "AI Engineer." },
  { start: 2.30, end: 3.00, text: "Full-Stack Developer." },
  { start: 3.05, end: 3.20, text: "Mobile" },
  { start: 3.25, end: 4.05, text: "App Developer." },
  { start: 4.10, end: 4.30, text: "From AI" },
  { start: 4.55, end: 5.15, text: "and machine learning" },
  { start: 6.05, end: 6.60, text: "to scalable applications," },
  { start: 6.65, end: 7.05, text: "I build technology" },
  { start: 7.30, end: 8.10, text: "that solves real problems." },
  { start: 8.15, end: 8.40, text: "Welcome to my workspace—" },
  { start: 8.55, end: 9.65, text: "where ideas become products." }
];

export default function TalkingPhoto() {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [subtitles, setSubtitles] = useState('');
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  // Mouse parallax tilt tracking
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    // Max 10 degrees tilt for premium feel
    setRotateX(-(y / (box.height / 2)) * 10);
    setRotateY((x / (box.width / 2)) * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Real-time video subtitle synchronization
  useEffect(() => {
    let intervalId;
    if (isPlaying && videoRef.current) {
      intervalId = setInterval(() => {
        const video = videoRef.current;
        if (!video || video.paused) return;

        const time = video.currentTime;
        const activeSegment = SUBTITLE_TIMELINE.find(
          (seg) => time >= seg.start && time <= seg.end
        );

        const nextText = activeSegment ? activeSegment.text : '';
        setSubtitles((current) => {
          if (current !== nextText) {
            return nextText;
          }
          return current;
        });
      }, 30); // Tight 30ms interval checks for millisecond precision
    }
    return () => clearInterval(intervalId);
  }, [isPlaying]);

  // Handle ended state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsPlaying(false);
      setSubtitles('');
    };

    video.addEventListener('ended', handleEnded);
    return () => {
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Stop video on unmount
  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  // Toggle playback
  const handlePlayToggle = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
      setSubtitles('');
      return;
    }

    setSubtitles('');
    setIsPlaying(true);

    video.play().catch((err) => {
      console.warn("Video play failed", err);
      setIsPlaying(false);
    });
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 max-w-lg mx-auto">
      {/* Centered avatar holder with glowing border */}
      <div className="relative group hover-target">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[var(--accent-color)] to-purple-600 opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
        
        {/* Aspect Ratio Container */}
        <div 
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transition: 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
          className="relative w-80 h-96 md:w-[350px] md:h-[420px] rounded-3xl overflow-hidden border border-white/10 glass-card bg-black"
        >
          {/* Avatar Video */}
          <video
            ref={videoRef}
            src="/hero.mp4"
            poster="/hero.png"
            playsInline
            className="w-full h-full object-cover select-none pointer-events-none transform group-hover:scale-102 transition-transform duration-500"
          />

          {/* Audio Pulsing Ring */}
          {isPlaying && (
            <motion.div 
              className="absolute inset-0 border-2 rounded-3xl pointer-events-none z-20"
              animate={{
                scale: [1, 1.02, 1],
                borderColor: ["rgba(168, 85, 247, 0.4)", "rgba(168, 85, 247, 0.8)", "rgba(168, 85, 247, 0.4)"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          )}

          {/* Floating Tap-To-Hear Audio Overlay Trigger */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center z-20">
            <button
              onClick={handlePlayToggle}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 bg-black/80 hover:bg-[var(--accent-color)] text-white hover:text-black border border-white/10 hover:border-transparent shadow-lg hover:shadow-[var(--accent-color-glow)] hover-target"
            >
              {isPlaying ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>STOP INTRO</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>HEAR INTRO</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtitles transcription area */}
      <div className="w-full min-h-[60px] flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {isPlaying && subtitles && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center text-sm md:text-base font-medium text-gray-300 max-w-md leading-relaxed font-sans italic"
            >
              "{subtitles}"
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
