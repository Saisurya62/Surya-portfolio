import { motion } from 'framer-motion';
import { ExternalLink, FolderOpen } from 'lucide-react';
import { playSound } from '../utils/sounds';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: "AI Based Traffic Management System",
    description: "An AI-powered traffic signal optimization system designed to reduce congestion and improve urban traffic flow using intelligent real-time queue detection.",
    tech: ["Python", "Machine Learning", "OpenCV", "Simulation"],
    github: "https://github.com/Saisurya62/traffic",
    demo: "https://traffic-management-demo.example.com",
    glowColor: "border-cyan-500/20 shadow-[0_0_30px_rgba(0,210,255,0.05)] hover:border-cyan-400/50"
  },
  {
    id: 2,
    title: "Voice Based Email System",
    description: "An accessibility-focused voice-controlled email platform for physically challenged users, enabling speech-to-text drafting and text-to-speech reading.",
    tech: ["React", "Web Speech API", "Node.js", "OAuth2"],
    github: "https://github.com/Saisurya62/voice",
    demo: "https://voice-email-demo.example.com",
    glowColor: "border-purple-500/20 shadow-[0_0_30px_rgba(157,78,221,0.05)] hover:border-purple-400/50"
  },
  {
    id: 3,
    title: "Civic Care",
    description: "A smart civic issue reporting platform with real-time geolocation tracking and transparency systems for municipal issue management.",
    tech: ["React", "Tailwind CSS", "Firebase", "Google Maps API"],
    github: "https://github.com/Saisurya62/civic-care",
    demo: "https://civic-care-demo.example.com",
    glowColor: "border-pink-500/20 shadow-[0_0_30px_rgba(255,0,127,0.05)] hover:border-pink-400/50"
  }
];

export default function Projects() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section
      id="projects"
      className="relative py-24 select-none tech-grid"
    >
      <div className="absolute top-1/4 left-1/10 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-wider uppercase">
            <FolderOpen className="w-3.5 h-3.5" />
            <span>03 // PORTFOLIO SHIELDS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            AI Engines & Dynamic Platforms
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              className={`glass-panel spotlight-card p-6 rounded-2xl flex flex-col justify-between border relative overflow-hidden transition-all duration-500 ${proj.glowColor} group cursor-pointer h-full`}
            >
              {/* Virtual scanning overlay */}
              <div className="absolute top-0 right-0 p-3 text-[10px] text-cyan-500/30 font-mono group-hover:text-cyan-400 transition-colors">
                PROJ_0{proj.id}
              </div>

              <div>
                {/* Visual Header / Mock Browser Header */}
                <div className="flex items-center space-x-1.5 pb-4 mb-4 border-b border-white/5 text-gray-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/5 group-hover:bg-cyan-500/40 transition-colors" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/5 group-hover:bg-purple-500/40 transition-colors" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/5 group-hover:bg-pink-500/40 transition-colors" />
                </div>

                {/* Project Info */}
                <h3 className="text-white text-base font-mono font-bold group-hover:text-cyan-400 transition-colors tracking-wide text-left mb-3">
                  {proj.title}
                </h3>
                <p className="text-gray-400 text-xs font-sans leading-relaxed text-left mb-6">
                  {proj.description}
                </p>
              </div>

              {/* Tech & CTA Footer */}
              <div className="space-y-4">
                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 justify-start">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-white/3 border border-white/5 text-[9px] font-mono text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => playSound('tick')}
                    onClick={() => playSound('click')}
                    className="flex items-center text-[10px] font-mono text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4 mr-1.5" />
                    <span>SOURCE</span>
                  </a>

                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => playSound('tick')}
                    onClick={() => playSound('click')}
                    className="flex items-center text-[10px] font-mono text-gray-400 hover:text-purple-400 transition-colors cursor-pointer"
                  >
                    <span>LAUNCH</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
