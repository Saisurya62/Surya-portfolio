import { motion } from 'framer-motion';
import { Sparkles, Code2, Brain, Database } from 'lucide-react';

const corePillars = [
  {
    icon: <Brain className="w-5 h-5 text-cyan-400" />,
    title: "Artificial Intelligence",
    desc: "Developing Machine Learning models, applying neural nets, and integrating intelligent features into scalable digital products."
  },
  {
    icon: <Code2 className="w-5 h-5 text-purple-400" />,
    title: "Full Stack Systems",
    desc: "Forging dynamic responsive frontends in React with clean, optimized Python backends to create high-performance user journeys."
  },
  {
    icon: <Database className="w-5 h-5 text-pink-400" />,
    title: "Data Analytics",
    desc: "Unlocking structural data insights using predictive statistical methods, cleaning models, and presenting visual data stories."
  }
];

export default function About() {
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
      id="about"
      className="relative py-24 select-none"
    >
      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01 // WHO IS SURYA</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Bridging AI Research & Production Code
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Bio text block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            onMouseMove={handleMouseMove}
            className="md:col-span-6 flex flex-col justify-center space-y-6 text-left glass-panel spotlight-card border-white/5 rounded-2xl p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <p className="text-gray-300 font-mono text-sm leading-relaxed">
              “Passionate AI & Data Science student with expertise in Python, React, Machine Learning, and modern web technologies. Focused on building impactful AI-powered solutions and futuristic digital products.”
            </p>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
              I specialize in making machines think and users smile. By blending state-of-the-art AI algorithms with crisp, modern web architectures, I build applications that bridge the gap between academic data models and production-ready applications. 
            </p>
            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-gray-500 block uppercase tracking-wider text-[10px]">Current focus</span>
                <span className="text-cyan-400 font-bold">Deep Learning & React v19</span>
              </div>
              <div>
                <span className="text-gray-500 block uppercase tracking-wider text-[10px]">Interests</span>
                <span className="text-purple-400 font-bold">Photography & Automation</span>
              </div>
            </div>
          </motion.div>

          {/* Cards block */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-4">
            {corePillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -3 }}
                onMouseMove={handleMouseMove}
                className="flex items-start space-x-4 glass-panel spotlight-card border-white/5 p-5 rounded-xl transition-all duration-300 text-left cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-white/3 border border-white/5 flex-shrink-0">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-white text-sm font-mono font-bold tracking-wide mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
