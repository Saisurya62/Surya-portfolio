import { Terminal } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-12 bg-bg-darker select-none overflow-hidden">
      {/* Decorative neon bottom line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-purple-600 opacity-30" />
      
      <div className="w-full max-w-5xl px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left branding */}
        <div className="flex items-center space-x-2 text-gray-500 font-mono text-xs">
          <Terminal className="w-4 h-4 text-cyan-500" />
          <span>PORTFOLIO_OS // CORE v4.3</span>
        </div>

        {/* Middle copy */}
        <div className="text-gray-600 text-[10px] font-mono uppercase tracking-widest">
          © {year} Parvthaneni Sai Surya Prakash. All rights reserved.
        </div>

        {/* Right status */}
        <div className="flex items-center space-x-2 text-[10px] font-mono text-gray-500">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>SYS_CONNECTION_SECURE</span>
        </div>

      </div>
    </footer>
  );
}
