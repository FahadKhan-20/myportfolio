import React from 'react';
import CursorGradientBackground from './components/CursorGradientBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsGrid from './components/ProjectsGrid';
import SkillsSection from './components/SkillsSection';
import Timeline from './components/Timeline';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="relative min-h-screen text-gray-300 bg-[#050508] overflow-hidden selection:bg-purple-500/30 selection:text-purple-200">
      {/* Dynamic Cursor Background Mesh */}
      <CursorGradientBackground />

      {/* Trailing Physics Custom Cursor */}
      <CustomCursor />

      {/* Sticky Shrinking Header */}
      <Navbar />

      {/* Main Single Page Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <ProjectsGrid />
        <SkillsSection />
        <Timeline />
        <ContactForm />
      </main>
    </div>
  );
}

export default App;
