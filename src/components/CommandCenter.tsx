import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, ArrowRight, CornerDownLeft } from 'lucide-react';

import { playSound } from '../utils/sounds';

interface CommandCenterProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

const commands = [
  { action: '/about', desc: 'Scroll to About section' },
  { action: '/skills', desc: 'Scroll to Skills section' },
  { action: '/projects', desc: 'Scroll to Projects section' },
  { action: '/certifications', desc: 'Scroll to Certifications' },
  { action: '/experience', desc: 'Scroll to Experience & Leadership' },
  { action: '/photography', desc: 'Scroll to Photography Gallery' },
  { action: '/contact', desc: 'Scroll to Contact Form' },
  { action: '/resume', desc: 'Open Interactive Resume' },
  { action: '/clear', desc: 'Clear command line output' },
];

export default function CommandCenter({ isOpen, onClose, onOpenResume }: CommandCenterProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      playSound('open');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    
    if (trimmed === '/clear') {
      playSound('click');
      setOutput([]);
      setInput('');
      return;
    }

    if (trimmed === '/resume') {
      playSound('click');
      setOutput((prev) => [...prev, '> Executing interactive resume sequence...']);
      setInput('');
      onClose();
      onOpenResume();
      return;
    }

    const matchedCmd = commands.find(c => c.action === trimmed);
    if (matchedCmd) {
      playSound('click');
      setOutput((prev) => [...prev, `> Navigating to ${trimmed}...`]);
      setInput('');
      onClose();
      
      const targetId = trimmed.replace('/', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      playSound('tick');
      setOutput((prev) => [
        ...prev,
        `> Command '${cmd}' not recognized. Type '/about', '/projects', '/skills', etc.`
      ]);
      setInput('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { playSound('close'); onClose(); }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg glass-panel-glow-blue border border-cyan-500/20 rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,210,255,0.15)] relative z-10 font-mono text-xs select-none"
          >
            {/* Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-cyan-500/20 bg-black/40">
              <Search className="w-4 h-4 text-cyan-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => { setInput(e.target.value); playSound('type'); }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCommand(input);
                  if (e.key === 'Escape') { playSound('close'); onClose(); }
                }}
                placeholder="Type command (e.g., /projects, /resume)..."
                className="flex-1 bg-transparent border-0 text-cyan-100 placeholder-cyan-500/50 outline-none text-xs"
              />
              <div className="flex items-center space-x-1.5 text-[9px] text-cyan-500/40 border border-cyan-500/10 px-1.5 py-0.5 rounded">
                <span>ESC to exit</span>
              </div>
            </div>

            {/* Content area */}
            <div className="max-h-64 overflow-y-auto p-4 space-y-3">
              {/* Outputs */}
              {output.length > 0 && (
                <div className="space-y-1 text-cyan-300">
                  {output.map((out, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="text-cyan-500/40 mr-1.5">&gt;</span>
                      <p>{out}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Suggestions header */}
              <div className="text-[10px] uppercase tracking-wider text-cyan-500/60 font-bold flex items-center">
                <Terminal className="w-3.5 h-3.5 mr-1.5" />
                Available Command Protocols
              </div>

              {/* Suggestions items */}
              <div className="grid grid-cols-1 gap-1">
                {commands.map((cmd) => (
                  <button
                    key={cmd.action}
                    onMouseEnter={() => playSound('tick')}
                    onClick={() => handleCommand(cmd.action)}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/2 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 text-left text-cyan-200 group transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-cyan-400 group-hover:translate-x-1 transition-transform font-bold flex items-center">
                      <ArrowRight className="w-3 h-3 mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {cmd.action}
                    </span>
                    <span className="text-[10px] text-cyan-500/50 group-hover:text-cyan-400/60 flex items-center">
                      {cmd.desc}
                      <CornerDownLeft className="w-2.5 h-2.5 ml-1.5 opacity-0 group-hover:opacity-100" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
