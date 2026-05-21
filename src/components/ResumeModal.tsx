import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, ExternalLink } from 'lucide-react';
import { playSound } from '../utils/sounds';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  const handleClose = () => {
    playSound('close');
    onClose();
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
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md print:hidden"
          />

          {/* Modal Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl h-[90vh] glass-panel border border-cyan-500/20 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative z-10 flex flex-col print:absolute print:inset-0 print:h-auto print:w-full print:bg-white print:text-black print:shadow-none print:border-none print:rounded-none select-none print:select-text"
          >
            {/* Header controls (web only) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/40 print:hidden">
              <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span>RESUME_INTERFACE_LOADED.CFG</span>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-[10px] uppercase tracking-wider font-bold shadow-[0_4px_15px_rgba(0,210,255,0.2)] hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Printable Document Container */}
            <div className="flex-1 overflow-y-auto p-6 md:p-12 print:overflow-visible print:p-0 print:m-0 bg-[#07070d]/50 print:bg-white text-left font-sans text-gray-200 print:text-black">
              {/* PRINT STYLE SHEET */}
              <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                  body, html {
                    background: #ffffff !important;
                    color: #000000 !important;
                    font-size: 11pt !important;
                    font-family: 'Outfit', sans-serif !important;
                  }
                  .print\\:hidden {
                    display: none !important;
                  }
                  .print-container {
                    padding: 0 !important;
                    margin: 0 !important;
                    background: transparent !important;
                    color: #000000 !important;
                  }
                  h1, h2, h3, h4, p, li, span, a {
                    color: #000000 !important;
                    text-shadow: none !important;
                  }
                  a {
                    text-decoration: underline !important;
                  }
                  /* Perfect A4 layout columns */
                  .resume-grid {
                    display: grid !important;
                    grid-template-columns: 4fr 8fr !important;
                    gap: 24px !important;
                  }
                  .resume-header {
                    border-bottom: 2px solid #000000 !important;
                    padding-bottom: 12px !important;
                    margin-bottom: 20px !important;
                  }
                  .resume-section-title {
                    border-bottom: 1px solid #666666 !important;
                    padding-bottom: 4px !important;
                    margin-bottom: 8px !important;
                    font-weight: bold !important;
                    text-transform: uppercase !important;
                    font-size: 12pt !important;
                  }
                }
              `}} />

              {/* Printable Body */}
              <div className="print-container w-full max-w-3xl mx-auto space-y-8 print:space-y-6">
                
                {/* Header Block */}
                <div className="resume-header flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 mb-6 print:border-black print:pb-3">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white print:text-black print:text-2xl">
                      Parvthaneni Sai Surya Prakash
                    </h1>
                    <p className="text-cyan-400 font-mono text-xs md:text-sm tracking-widest uppercase mt-1 print:text-black print:font-bold">
                      AI & Full Stack Developer
                    </p>
                  </div>
                  
                  {/* Contact Info */}
                  <div className="mt-4 md:mt-0 space-y-1 font-mono text-[10px] md:text-xs text-gray-400 print:text-black print:text-[9.5pt]">
                    <div className="flex items-center md:justify-end space-x-2">
                      <Mail className="w-3.5 h-3.5 text-cyan-400 print:text-black" />
                      <a href="mailto:saisuryaprakash578@gmail.com" className="hover:text-white transition-colors">
                        saisuryaprakash578@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center md:justify-end space-x-2">
                      <Phone className="w-3.5 h-3.5 text-purple-400 print:text-black" />
                      <a href="tel:+919390323426" className="hover:text-white transition-colors">
                        +91 93903 23426
                      </a>
                    </div>
                    <div className="flex items-center md:justify-end space-x-2">
                      <GithubIcon className="w-3.5 h-3.5 text-pink-400 print:text-black" />
                      <a href="https://github.com/Saisurya62" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                        github.com/Saisurya62
                      </a>
                    </div>
                    <div className="flex items-center md:justify-end space-x-2">
                      <LinkedinIcon className="w-3.5 h-3.5 text-emerald-400 print:text-black" />
                      <a href="https://linkedin.com/in/sai-surya-3b1683316" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                        linkedin.com/in/sai-surya-3b1683316
                      </a>
                    </div>
                  </div>
                </div>

                {/* Main Two Column layout */}
                <div className="resume-grid grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column (Skills, Education, Certs) */}
                  <div className="md:col-span-4 space-y-6">
                    
                    {/* Professional Summary (Print context) */}
                    <div className="hidden print:block">
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-3 print:text-black">
                        Profile
                      </h2>
                      <p className="text-xs text-gray-300 print:text-black leading-relaxed">
                        Passionate AI & Data Science student with practical experience in Python, React, Machine Learning, and Cloud architectures. Proven track record leading software sprint groups and applying predictive data analytics to real-world pipelines.
                      </p>
                    </div>

                    {/* Education */}
                    <div>
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-3 print:text-black">
                        Education
                      </h2>
                      <div className="space-y-3 font-mono text-xs print:text-black text-left">
                        <div>
                          <div className="text-white font-bold print:text-black">B.Tech - Artificial Intelligence & Data Science</div>
                          <div className="text-cyan-400/80 text-[10px] print:text-black">Ongoing Student Program</div>
                        </div>
                      </div>
                    </div>

                    {/* Skills Categories */}
                    <div>
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-3 print:text-black">
                        Technical Stack
                      </h2>
                      <div className="space-y-3 font-mono text-xs print:text-black text-left">
                        <div>
                          <div className="text-white font-bold uppercase tracking-wider text-[10px] print:text-black print:font-bold">Programming</div>
                          <p className="text-gray-400 text-[11px] print:text-black mt-0.5">Python</p>
                        </div>
                        <div>
                          <div className="text-white font-bold uppercase tracking-wider text-[10px] print:text-black print:font-bold">Frontend System</div>
                          <p className="text-gray-400 text-[11px] print:text-black mt-0.5">React, HTML5, CSS3, Tailwind CSS</p>
                        </div>
                        <div>
                          <div className="text-white font-bold uppercase tracking-wider text-[10px] print:text-black print:font-bold">AI / ML / Data</div>
                          <p className="text-gray-400 text-[11px] print:text-black mt-0.5">Machine Learning models, Data Analytics pipelines, AI prompt suites</p>
                        </div>
                        <div>
                          <div className="text-white font-bold uppercase tracking-wider text-[10px] print:text-black print:font-bold">Cloud & Network</div>
                          <p className="text-gray-400 text-[11px] print:text-black mt-0.5">Cloud Computing (AWS EC2/Lambda), Subnet Routing & Networking basics</p>
                        </div>
                      </div>
                    </div>

                    {/* Certifications (Brief) */}
                    <div>
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-3 print:text-black">
                        Credentials
                      </h2>
                      <ul className="space-y-1.5 font-mono text-[10px] print:text-black text-gray-400 list-disc list-inside text-left">
                        <li>NPTEL Industrial IoT 4.0</li>
                        <li>AICTE Intelligent Automation</li>
                        <li>AICTE AI-ML Virtual Program</li>
                        <li>AICTE AWS Cloud Virtual</li>
                        <li>AICTE Juniper Networks</li>
                      </ul>
                    </div>

                  </div>

                  {/* Right Column (Experience & Projects) */}
                  <div className="md:col-span-8 space-y-6">
                    
                    {/* Experience Section */}
                    <div>
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-4 print:text-black">
                        Experience & Leadership
                      </h2>
                      
                      <div className="space-y-5 text-left">
                        {/* Job 1 */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white print:text-black">Team Lead - Visionaries Program</span>
                            <span className="text-cyan-400 print:text-black text-[10px]">Ongoing</span>
                          </div>
                          <ul className="mt-2 space-y-1 text-xs text-gray-400 list-disc list-inside leading-relaxed print:text-black">
                            <li>Orchestrated software engineering sprints, aligning deliverables with academic objectives.</li>
                            <li>Delegated technical tasks across front-end integration and data cleaning sub-groups.</li>
                            <li>Conducted code reviews, ensuring robust standards in Python and React.</li>
                            <li>Fostered agile workflows, facilitating continuous mock demo deployments.</li>
                          </ul>
                        </div>

                        {/* Job 2 */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white print:text-black">Club Member - Photography Club</span>
                            <span className="text-purple-400 print:text-black text-[10px]">Ongoing</span>
                          </div>
                          <ul className="mt-2 space-y-1 text-xs text-gray-400 list-disc list-inside leading-relaxed print:text-black">
                            <li>Captured architectural, landscape, and street photography focusing on lighting dynamics.</li>
                            <li>Co-managed visual assets for promotional materials and event galleries.</li>
                            <li>Analyzed exposures, color-grading configurations, and composition models.</li>
                            <li>Hosted workshops sharing visual framing and asset editing pipelines.</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Projects Section */}
                    <div>
                      <h2 className="resume-section-title text-white font-mono text-sm tracking-wider uppercase border-b border-white/5 pb-1 mb-4 print:text-black">
                        Key Engineering Projects
                      </h2>
                      
                      <div className="space-y-4 text-left">
                        {/* Project 1 */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white print:text-black">AI Based Traffic Management System</span>
                            <a href="https://github.com/Saisurya62/traffic" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline flex items-center print:hidden">
                              github <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
                            </a>
                          </div>
                          <p className="text-xs text-gray-400 print:text-black mt-1 leading-relaxed">
                            An AI-powered traffic signal optimization system designed to reduce congestion and improve urban traffic flow using intelligent real-time queue detection. Configured with OpenCV frameworks and custom density simulation parameters in Python.
                          </p>
                        </div>

                        {/* Project 2 */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white print:text-black">Voice Based Email System</span>
                            <a href="https://github.com/Saisurya62/voice" target="_blank" rel="noreferrer" className="text-purple-400 hover:underline flex items-center print:hidden">
                              github <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
                            </a>
                          </div>
                          <p className="text-xs text-gray-400 print:text-black mt-1 leading-relaxed">
                            Accessibility-focused platform designed for physically challenged users, enabling hands-free drafting and reading of emails. Integrated speech-to-text engines, OAuth2 verification pipelines, and text-to-speech rendering protocols in React.
                          </p>
                        </div>

                        {/* Project 3 */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-white print:text-black">Civic Care</span>
                            <a href="https://github.com/Saisurya62/civic-care" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline flex items-center print:hidden">
                              github <ExternalLink className="w-2.5 h-2.5 ml-0.5" />
                            </a>
                          </div>
                          <p className="text-xs text-gray-400 print:text-black mt-1 leading-relaxed">
                            Smart civic issue reporting platform featuring Google Maps API mapping, geolocation uploads, real-time ticket progress tracing, and database dashboard sync powered by React and Firebase.
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
