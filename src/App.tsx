import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import ThreeCanvas from './components/ThreeCanvas';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import CommandCenter from './components/CommandCenter';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ScrollHUD from './components/ScrollHUD';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Experience from './sections/Experience';
import Photography from './sections/Photography';
import GithubStats from './sections/GithubStats';
import Contact from './sections/Contact';

import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Toggle body scroll locking during the loading screen phase or when resume modal is open
  useEffect(() => {
    if (isLoading || isResumeOpen) {
      document.body.classList.add('loading-lock');
    } else {
      document.body.classList.remove('loading-lock');
    }
  }, [isLoading, isResumeOpen]);

  // Handle Ctrl+K shortcut to open Command Center
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandCenterOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen text-gray-100 bg-[#050508] overflow-hidden">
          {/* 3D Background */}
          <ThreeCanvas />

          {/* Mouse cursor glowing element */}
          <CursorGlow />

          {/* Floating Navigation */}
          <Navbar onOpenCommandCenter={() => setIsCommandCenterOpen(true)} />

          {/* Core Layout Containers */}
          <main className="relative z-10 w-full">
            <Hero onOpenResume={() => setIsResumeOpen(true)} />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Experience />
            <Photography />
            <GithubStats />
            <Contact />
          </main>

          {/* Core Layout Footer */}
          <Footer />

          {/* Interactive Chatbot */}
          <Chatbot />

          {/* Raycast/Spotlight Menu Console */}
          <CommandCenter
            isOpen={isCommandCenterOpen}
            onClose={() => setIsCommandCenterOpen(false)}
            onOpenResume={() => setIsResumeOpen(true)}
          />

          {/* Printable interactive Resume Modal */}
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />

          {/* Scroll progress HUD indicator */}
          <ScrollHUD />
        </div>
      )}
    </>
  );
}

export default App;
