import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Terminal, Cpu } from 'lucide-react';
import { playSound } from '../utils/sounds';

const typewriterPhrases = [
  "Building intelligent digital experiences with AI",
  "Engineering predictive models and neural networks",
  "Developing ultra-premium Full Stack applications",
  "Capturing cinematic light and structural frames"
];

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const [displayText, setDisplayText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const currentPhrase = typewriterPhrases[phraseIdx];
    
    const tick = () => {
      setDisplayText((prev) => {
        if (isDeleting) {
          const nextVal = currentPhrase.substring(0, prev.length - 1);
          playSound('type');
          if (nextVal === '') {
            setIsDeleting(false);
            setPhraseIdx((prevIdx) => (prevIdx + 1) % typewriterPhrases.length);
          }
          return nextVal;
        } else {
          const nextVal = currentPhrase.substring(0, prev.length + 1);
          playSound('type');
          if (nextVal === currentPhrase) {
            setIsDeleting(true);
          }
          return nextVal;
        }
      });
    };

    const speed = isDeleting ? 30 : 60;
    
    if (!isDeleting && displayText === currentPhrase) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2500);
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((prevIdx) => (prevIdx + 1) % typewriterPhrases.length);
      }, 500);
    } else {
      timer = setTimeout(tick, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIdx]);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Map coordinates to small rotation angles
    const rx = -(y / (rect.height / 2)) * 12;
    const ry = (x / (rect.width / 2)) * 12;
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden tech-grid select-none"
    >
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full max-w-5xl px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Info Column */}
        <div className="md:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel border-cyan-500/10 text-cyan-400 font-mono text-[10px] tracking-widest uppercase"
          >
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            <span>NEURAL INTERFACE ACTIVE</span>
          </motion.div>

          <div className="space-y-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-base md:text-lg font-mono tracking-widest text-cyan-400 font-bold uppercase"
            >
              AI & Full Stack Developer
            </motion.h2>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-none font-sans"
            >
              Parvthaneni Sai<br />
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(0,210,255,0.2)]">
                Surya Prakash
              </span>
            </motion.h1>
          </div>

          <div className="min-h-[50px]">
            <p className="text-gray-400 text-sm md:text-base font-mono leading-relaxed max-w-lg">
              &gt; {displayText}
              <span className="inline-block w-1.5 h-4 bg-cyan-400 ml-1 animate-pulse" />
            </p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#projects"
              onMouseEnter={() => playSound('tick')}
              onClick={() => playSound('click')}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-xs uppercase tracking-wider font-bold shadow-[0_4px_20px_rgba(0,210,255,0.25)] hover:shadow-[0_0_30px_rgba(0,210,255,0.5)] transition-all duration-300 flex items-center space-x-2 group hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              onMouseEnter={() => playSound('tick')}
              onClick={() => playSound('click')}
              className="px-6 py-3 rounded-lg glass-panel hover:bg-white/5 border-white/10 hover:border-cyan-500/30 text-cyan-400 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 hover:-translate-y-0.5 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </a>

            <a
              href="#"
              onMouseEnter={() => playSound('tick')}
              onClick={(e) => {
                e.preventDefault();
                playSound('click');
                onOpenResume();
              }}
              className="px-6 py-3 rounded-lg glass-panel hover:bg-white/5 border-white/10 hover:border-purple-500/30 text-purple-400 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2 hover:-translate-y-0.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right Graphic Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="md:col-span-5 flex justify-center items-center"
        >
          <div 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ 
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.15s ease-out'
            }}
            className="relative w-72 h-72 md:w-80 md:h-80 select-none cursor-pointer"
          >
            {/* Hologram Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/30 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-double border-purple-500/20 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute inset-8 rounded-full border border-cyan-400/10 animate-[pulse_3s_ease-in-out_infinite]" />
            
            {/* Outer Hexagon Shield Graphic */}
            <div className="absolute inset-12 flex items-center justify-center bg-[#0d0d15]/75 backdrop-blur-md rounded-3xl border border-white/5 shadow-[0_0_50px_rgba(0,210,255,0.15)] overflow-hidden">
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.08),transparent_70%)]" />
              <div className="flex flex-col items-center justify-center space-y-4 p-6 z-10 text-center font-mono w-full">
                <Terminal className="w-10 h-10 text-cyan-400 animate-pulse" />
                <div>
                  <h3 className="text-white text-xs font-bold tracking-widest uppercase">SYS INIT</h3>
                  <p className="text-[9px] text-purple-400">SURYA_PRAKASH.SH</p>
                </div>
                
                {/* Diagnostics block */}
                <div className="w-full bg-cyan-950/20 border border-cyan-500/20 rounded p-2 text-left space-y-2">
                  <div className="flex items-center justify-between text-[8px] text-cyan-400/80">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      <span>ML ENGINE ONLINE</span>
                    </div>
                    <span>LOSS: 0.042</span>
                  </div>
                  
                  {/* Visual graph mockup */}
                  <div className="h-6 w-full flex items-end space-x-0.5 bg-black/40 rounded p-1 border border-white/5">
                    <div className="h-2 w-full bg-cyan-500/30 rounded-[1px] animate-[pulse_1s_infinite_100ms]" style={{ height: '35%' }} />
                    <div className="h-3 w-full bg-purple-500/30 rounded-[1px] animate-[pulse_1s_infinite_300ms]" style={{ height: '55%' }} />
                    <div className="h-2 w-full bg-cyan-500/30 rounded-[1px] animate-[pulse_1s_infinite_200ms]" style={{ height: '45%' }} />
                    <div className="h-4 w-full bg-purple-500/30 rounded-[1px] animate-[pulse_1s_infinite_400ms]" style={{ height: '80%' }} />
                    <div className="h-5 w-full bg-pink-500/30 rounded-[1px] animate-[pulse_1s_infinite_500ms]" style={{ height: '95%' }} />
                  </div>
                  
                  <div className="text-[8px] text-purple-400/80">&gt; REACT CLIENT OK</div>
                  <div className="text-[8px] text-gray-400/80">&gt; PORT FOLIO v4.3</div>
                </div>
              </div>
            </div>

            {/* Glowing Corner Accents */}
            <span className="absolute top-6 left-6 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
            <span className="absolute top-6 right-6 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
            <span className="absolute bottom-6 left-6 w-3 h-3 border-b-2 border-l-2 border-purple-500" />
            <span className="absolute bottom-6 right-6 w-3 h-3 border-b-2 border-r-2 border-purple-500" />
          </div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500/50 flex flex-col items-center space-y-1 cursor-pointer hover:text-cyan-400 transition-colors"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-mono text-[9px] tracking-widest uppercase">SCROLL ENGINE</span>
        <span className="w-1 h-3 bg-cyan-500/30 rounded-full flex items-start justify-center">
          <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" />
        </span>
      </motion.div>
    </section>
  );
}
