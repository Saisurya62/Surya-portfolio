import { motion } from 'framer-motion';
import { UserCheck, Camera, Sparkles, Terminal } from 'lucide-react';

const history = [
  {
    role: "Team Lead",
    organization: "Visionaries Program",
    period: "Ongoing",
    icon: <UserCheck className="w-5 h-5 text-cyan-400" />,
    bullets: [
      "Orchestrated software engineering sprints, aligning deliverables with academic objectives.",
      "Delegated technical tasks across front-end integration and data cleaning sub-groups.",
      "Conducted code review check-ins, ensuring robust standards across Python and React stacks.",
      "Fostered agile sprints, facilitating system updates and mock demo deployments."
    ]
  },
  {
    role: "Club Member",
    organization: "Photography Club",
    period: "Ongoing",
    icon: <Camera className="w-5 h-5 text-purple-400" />,
    bullets: [
      "Captured architectural, landscape, and street photography focusing on lighting dynamics.",
      "Co-managed visual assets for promotional materials and event galleries.",
      "Analyzed light exposures, color-grading schemes, and cinematic composition models.",
      "Hosted workshops sharing visual framing basics and digital asset editing pipelines."
    ]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 select-none tech-grid"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-4xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-3">
          <div className="inline-flex items-center space-x-1 text-purple-400 font-mono text-xs tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05 // LEADERSHIP SEQUENCE</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Experience & Team Leadership
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-white/10 md:pl-10 pl-6 space-y-12 max-w-3xl mx-auto text-left">
          
          {history.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group cursor-pointer"
            >
              {/* Timeline Connector Dot */}
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-bg-darker border border-white/10 group-hover:border-cyan-500/50 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all">
                <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-150 transition-transform" />
              </span>

              {/* Card Container */}
              <div className="glass-panel p-6 rounded-xl border border-white/5 group-hover:border-white/10 shadow-lg relative overflow-hidden transition-all duration-300">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Terminal className="w-20 h-20 text-cyan-400" />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-3 mb-4 gap-2">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-white/2 border border-white/5">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-white text-base font-mono font-bold tracking-wide">
                        {item.role}
                      </h3>
                      <p className="text-cyan-400/80 font-mono text-[11px] uppercase tracking-widest">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/3 border border-white/5 text-[9px] font-mono text-gray-400 tracking-wider w-fit">
                    {item.period}
                  </span>
                </div>

                <ul className="space-y-2 text-xs md:text-sm text-gray-400 leading-relaxed font-sans list-disc list-inside">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="hover:text-gray-300 transition-colors">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
