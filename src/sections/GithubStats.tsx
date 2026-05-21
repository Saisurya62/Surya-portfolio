import { motion } from 'framer-motion';
import { GitPullRequest, GitFork, BookOpen, Star, RefreshCw } from 'lucide-react';

// Generates a mock grid array for the contributions calendar (53 columns x 7 rows = 371 days)
const generateGridData = () => {
  const grid = [];
  for (let i = 0; i < 350; i++) {
    // Bias towards low intensities with occasional high spikes
    const rand = Math.random();
    let val = 0;
    if (rand > 0.95) val = 4;
    else if (rand > 0.85) val = 3;
    else if (rand > 0.6) val = 2;
    else if (rand > 0.3) val = 1;
    grid.push(val);
  }
  return grid;
};

const statsItems = [
  { label: "Public Repositories", value: "37", icon: <BookOpen className="w-4 h-4 text-cyan-400" /> },
  { label: "Total Contributions (YTD)", value: "1,429", icon: <Star className="w-4 h-4 text-purple-400" /> },
  { label: "Pull Requests Merged", value: "84", icon: <GitPullRequest className="w-4 h-4 text-pink-400" /> },
  { label: "Repository Forks", value: "19", icon: <GitFork className="w-4 h-4 text-emerald-400" /> },
];

export default function GithubStats() {
  const gridData = generateGridData();

  return (
    <section id="github-stats" className="relative py-20 select-none">
      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Card wrapper */}
        <div className="glass-panel border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-left">
          {/* Neon background blur */}
          <div className="absolute -top-1/4 -right-1/4 w-[250px] h-[250px] bg-cyan-500/5 rounded-full blur-[80px]" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 mb-6 gap-4">
            <div className="flex items-center space-x-3">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <h3 className="text-white text-base font-mono font-bold uppercase tracking-wider">
                GITHUB CORE DATA METRICS
              </h3>
            </div>
            <div className="flex items-center text-[10px] text-gray-500 font-mono">
              <RefreshCw className="w-3 h-3 mr-1.5 animate-spin" style={{ animationDuration: '6s' }} />
              <span>LIVE DATA REFRESHING... OK</span>
            </div>
          </div>

          {/* Stats numerical list */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statsItems.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-4 rounded-xl bg-white/2 border border-white/5 flex items-center space-x-4"
              >
                <div className="p-2 rounded bg-white/3 border border-white/5 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">{item.label}</div>
                  <div className="text-lg md:text-xl font-bold font-mono text-white mt-0.5">{item.value}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contributions calendar grid representation */}
          <div className="space-y-3 font-mono">
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">
              ANNUAL CONTRIBUTION COMMITS HEATMAP
            </div>

            <div className="p-4 rounded-xl bg-[#07070a] border border-white/5 flex flex-col space-y-4">
              {/* The grid layout */}
              <div className="flex flex-wrap gap-0.5 max-h-[100px] overflow-hidden justify-center md:justify-start">
                {gridData.map((intensity, index) => {
                  let colorClass = "bg-[#11121c]"; // intensity 0
                  if (intensity === 1) colorClass = "bg-cyan-950/80 border border-cyan-900/20";
                  if (intensity === 2) colorClass = "bg-cyan-850 border border-cyan-700/20";
                  if (intensity === 3) colorClass = "bg-cyan-600 shadow-[0_0_8px_rgba(0,210,255,0.3)]";
                  if (intensity === 4) colorClass = "bg-purple-600 shadow-[0_0_12px_rgba(157,78,221,0.5)]";

                  return (
                    <div
                      key={index}
                      className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-[1px] transition-colors hover:scale-125 duration-300 ${colorClass}`}
                      title={`Intensity level: ${intensity}`}
                    />
                  );
                })}
              </div>

              {/* Grid Legend */}
              <div className="flex items-center justify-between text-[8px] text-gray-500 pt-1.5 border-t border-white/5">
                <span>12 MONTHS CONCURRENT GRAPH</span>
                <div className="flex items-center space-x-1">
                  <span>Less</span>
                  <div className="w-1.5 h-1.5 bg-[#11121c] rounded-[1px]" />
                  <div className="w-1.5 h-1.5 bg-cyan-950 rounded-[1px]" />
                  <div className="w-1.5 h-1.5 bg-cyan-850 rounded-[1px]" />
                  <div className="w-1.5 h-1.5 bg-cyan-600 rounded-[1px]" />
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-[1px]" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
