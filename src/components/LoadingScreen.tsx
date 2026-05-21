import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLogs = [
  "INITIALIZING QUANTUM CORE...",
  "ESTABLISHING SECURE HANDSHAKE...",
  "LOADING NEURAL MODEL CONFIGURATIONS...",
  "COMPILING INTERACTIVE 3D COMPONENT PIPELINES...",
  "PARSING DEVELOPER DATA STREAM...",
  "SYSTEM STATUS: OPTIMAL.",
  "DECRYPTING PORTFOLIO..."
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Add logs one by one
    if (stage < bootLogs.length) {
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, bootLogs[stage]]);
        setStage(stage + 1);
        setProgress(Math.round(((stage + 1) / bootLogs.length) * 100));
      }, 350);
      return () => clearTimeout(timer);
    } else {
      // Wait a moment and then call onComplete
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(finishTimer);
    }
  }, [stage, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6 } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050508] p-6 font-mono text-xs md:text-sm text-cyan-400 select-none"
      >
        <div className="w-full max-w-xl glass-panel-glow-blue border border-cyan-500/20 rounded-lg p-6 relative overflow-hidden shadow-[0_0_50px_rgba(0,210,255,0.1)]">
          {/* Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%]" />
          
          <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-4">
            <div className="flex space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="text-cyan-500/60 font-mono tracking-widest text-[10px]">
              AI-PORTFOLIO-OS v4.2
            </div>
          </div>

          <div className="space-y-2 min-h-[160px] overflow-hidden text-left">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`${index === bootLogs.length - 1 ? 'text-purple-400 font-bold' : ''}`}
              >
                <span className="text-cyan-500/40 font-bold mr-2">&gt;</span>
                {log}
              </motion.div>
            ))}
            {stage < bootLogs.length && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-4 bg-cyan-400 ml-2"
              />
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-8">
            <div className="flex justify-between items-center text-[10px] text-cyan-500/60 mb-2 font-mono">
              <span>BOOTING CORE INTERFACE</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-black/60 rounded-full overflow-hidden border border-cyan-500/10">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
