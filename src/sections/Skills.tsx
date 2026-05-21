import { motion } from 'framer-motion';
import { Terminal, Code, Cpu, Cloud, Award } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming",
    icon: <Terminal className="w-4.5 h-4.5 text-cyan-400" />,
    skills: [
      { name: "Python", level: 90 },
    ]
  },
  {
    title: "Frontend",
    icon: <Code className="w-4.5 h-4.5 text-purple-400" />,
    skills: [
      { name: "React", level: 85 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
    ]
  },
  {
    title: "AI / ML",
    icon: <Cpu className="w-4.5 h-4.5 text-pink-400" />,
    skills: [
      { name: "Machine Learning", level: 80 },
      { name: "Data Analytics", level: 85 },
      { name: "AI Tools", level: 90 },
    ]
  },
  {
    title: "Cloud & Network",
    icon: <Cloud className="w-4.5 h-4.5 text-emerald-400" />,
    skills: [
      { name: "Cloud Computing", level: 75 },
      { name: "Networking", level: 80 },
    ]
  },
  {
    title: "Soft Skills",
    icon: <Award className="w-4.5 h-4.5 text-yellow-400" />,
    skills: [
      { name: "Leadership", level: 90 },
      { name: "Problem Solving", level: 95 },
      { name: "Teamwork", level: 90 },
      { name: "Communication", level: 85 },
    ]
  }
];

export default function Skills() {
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
      id="skills"
      className="relative py-24 select-none"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-purple-400 font-mono text-xs tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>02 // SKILL VECTORS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Technical Stack & Capabilities
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Skills Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              onMouseMove={handleMouseMove}
              className="glass-panel spotlight-card border-white/5 rounded-xl p-6 flex flex-col space-y-4 transition-all duration-300 shadow-xl"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 pb-3 border-b border-white/5">
                <div className="p-2 rounded-lg bg-white/2 border border-white/5">
                  {category.icon}
                </div>
                <h3 className="text-white text-sm font-mono font-bold uppercase tracking-wider">
                  {category.title}
                </h3>
              </div>

              {/* Category Skills */}
              <div className="space-y-4 pt-1">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5 text-left font-mono">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    {/* Progress Slider */}
                    <div className="h-1 bg-black/60 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
