import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VolumeX, Play } from 'lucide-react';

const INTRO_TEXT = "Hie, I'm Fahad Ali Khan. AI Engineer. Full-Stack Developer. Mobile App Developer. From AI and machine learning to scalable web and mobile applications, I build technology that solves real problems. Welcome to my workspace—where ideas become products.";

// Precise subtitle timestamps in seconds decoded from user recording
const SUBTITLE_TIMELINE = [
  { start: 0.90, end: 1.50, text: "Hie" },
  { start: 1.95, end: 3.50, text: "I'm Fahad Ali Khan." },
  { start: 3.90, end: 4.80, text: "AI Engineer." },
  { start: 5.10, end: 6.00, text: "Full-Stack Developer." },
  { start: 6.50, end: 8.50, text: "Mobile App Developer." },
  { start: 9.25, end: 13.50, text: "From AI and machine learning to scalable web and mobile applications," },
  { start: 13.85, end: 16.30, text: "I build technology that solves real problems." },
  { start: 16.65, end: 18.20, text: "Welcome to my workspace—" },
  { start: 18.55, end: 21.50, text: "where ideas become products." }
];

export default function TalkingPhoto() {
  const audioRef = useRef(null);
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

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Real-time audio subtitle synchronization
  useEffect(() => {
    let intervalId;
    if (isPlaying && audioRef.current) {
      intervalId = setInterval(() => {
        const audio = audioRef.current;
        if (!audio || audio.paused) return;

        const time = audio.currentTime;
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

  // Web Speech Synthesis Fallback
  const playSpeechSynth = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(INTRO_TEXT);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          const charIndex = event.charIndex;
          const spokenText = INTRO_TEXT.substring(0, charIndex + event.charLength);
          setSubtitles(spokenText);
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setSubtitles('');
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setSubtitles('');
      };

      window.speechSynthesis.speak(utterance);
    } else {
      // Precise timer simulation fallback if speech synthesis is unsupported
      const timeline = [
        { time: 900, text: "Hie" },
        { time: 1950, text: "I'm Fahad Ali Khan." },
        { time: 3900, text: "AI Engineer." },
        { time: 5100, text: "Full-Stack Developer." },
        { time: 6500, text: "Mobile App Developer." },
        { time: 9250, text: "From AI and machine learning to scalable web and mobile applications," },
        { time: 13850, text: "I build technology that solves real problems." },
        { time: 16650, text: "Welcome to my workspace—" },
        { time: 18550, text: "where ideas become products." }
      ];
      timeline.forEach((item) => {
        setTimeout(() => {
          if (!audioRef.current || audioRef.current.paused) {
            setSubtitles(item.text);
          }
        }, item.time);
      });
      // Clear after 21.5s
      setTimeout(() => {
        setIsPlaying(false);
        setSubtitles('');
      }, 21500);
    }
  };

  // Toggle playback
  const handlePlayToggle = () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setSubtitles('');
      return;
    }

    setSubtitles('');
    setIsPlaying(true);

    const playAudioFile = (src, fallback) => {
      try {
        const audio = new Audio(src);
        audioRef.current = audio;

        audio.addEventListener('canplaythrough', () => {
          if (audioRef.current !== audio) return;
          audio.play().catch((err) => {
            console.warn("Audio play failed, falling back", err);
            fallback();
          });
        });

        audio.addEventListener('error', () => {
          if (audioRef.current !== audio) return;
          fallback();
        });

        audio.addEventListener('ended', () => {
          if (audioRef.current === audio) {
            setIsPlaying(false);
            setSubtitles('');
          }
        });

        // Timeout fallback
        setTimeout(() => {
          if (audioRef.current !== audio) return;
          if (audio.networkState === 3 || audio.readyState === 0) {
            fallback();
          }
        }, 1500);

      } catch (e) {
        console.warn("Audio element initialization failed", e);
        fallback();
      }
    };

    // Chain audio files: intro.mp3.m4a -> intro.m4a -> intro.mp3 -> speech synth
    playAudioFile('/audio/intro.mp3.m4a', () => {
      playAudioFile('/audio/intro.m4a', () => {
        playAudioFile('/audio/intro.mp3', () => {
          playSpeechSynth();
        });
      });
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
          className="relative w-80 h-96 md:w-[350px] md:h-[420px] rounded-3xl overflow-hidden border border-white/10 glass-card"
        >
          {/* Avatar Image */}
          <img
            src="/hero.png"
            alt="Fahad Ali Khan"
            className="w-full h-full object-cover select-none pointer-events-none transform group-hover:scale-105 transition-transform duration-500"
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
