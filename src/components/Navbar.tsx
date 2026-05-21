import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Volume2, VolumeX } from 'lucide-react';
import { playSound, getMuted, setMuted as setSoundMuted } from '../utils/sounds';

const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Experience', href: '#experience' },
  { name: 'Photography', href: '#photography' },
  { name: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenCommandCenter: () => void;
}

export default function Navbar({ onOpenCommandCenter }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(getMuted());

  const toggleMute = () => {
    const nextMute = !isMuted;
    setSoundMuted(nextMute);
    setIsMuted(nextMute);
    if (!nextMute) {
      setTimeout(() => playSound('click'), 50);
    }
  };

  // Monitor scroll to update header styling and highlight active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const target = document.querySelector(item.href) as HTMLElement;
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.replace('#', ''));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-5xl rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-panel border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onMouseEnter={() => playSound('tick')}
            onClick={() => playSound('click')}
            className="flex items-center space-x-2 text-white font-mono font-bold tracking-tight"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              SURYA.DEV
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => playSound('tick')}
                  onClick={() => playSound('click')}
                  className={`relative px-4 py-1.5 text-xs tracking-wider uppercase font-mono transition-colors duration-300 rounded-full ${
                    isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/20 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleMute}
              title={isMuted ? "Unmute Sound Effects" : "Mute Sound Effects"}
              className="p-2 rounded-full glass-panel border-white/10 hover:border-cyan-500/30 text-gray-400 hover:text-cyan-400 transition-all duration-300 cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-purple-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>

            <button
              onClick={() => {
                playSound('click');
                onOpenCommandCenter();
              }}
              title="Open Command Center (Ctrl+K)"
              className="p-2 rounded-full glass-panel border-white/10 hover:border-cyan-500/30 text-gray-400 hover:text-cyan-400 transition-all duration-300 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => {
                playSound('click');
                setIsOpen(!isOpen);
              }}
              className="md:hidden p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[92%] z-30 glass-panel border border-white/10 rounded-2xl py-6 px-6 flex flex-col space-y-4 md:hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => playSound('tick')}
                onClick={() => {
                  playSound('click');
                  setIsOpen(false);
                }}
                className={`py-2 text-center text-sm font-mono tracking-wider uppercase border-b border-white/5 last:border-b-0 ${
                  activeSection === item.href.replace('#', '')
                    ? 'text-cyan-400 font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
