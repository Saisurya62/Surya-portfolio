import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, X, Cpu, Key, Calendar, Database, CheckCircle2 } from 'lucide-react';
import { playSound } from '../utils/sounds';

const certs = [
  {
    title: "NPTEL IIoT 4.0 Certification",
    issuer: "National Programme on Technology Enhanced Learning",
    date: "Verified",
    description: "Deep dive into Industrial Internet of Things, sensor networks, cloud computing interfaces, smart grids, and industry 4.0 architectures.",
    skills: ["Industrial IoT", "Sensor Networks", "Cloud Gateways", "Smart Grids", "Industry 4.0"],
    hash: "SHA256: 7f8a9b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d",
    credentialId: "NPTEL-2025-IIOT40-0938",
    duration: "12 Weeks (Jan - Apr 2025)",
    grade: "Elite + Gold Standard"
  },
  {
    title: "Intelligent Automation Internship",
    issuer: "AICTE - Blue Prism Academy",
    date: "Verified",
    description: "Built robotic process automation (RPA) workflows, simulating desktop automation, database triggers, and business service bots.",
    skills: ["Robotic Process Automation", "Blue Prism RPA", "Workflow Optimization", "Bot Deployment"],
    hash: "SHA256: 1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f",
    credentialId: "BLUEPRISM-IA-2024-8841",
    duration: "8 Weeks Internship",
    grade: "Grade A / Excellent"
  },
  {
    title: "AI-ML Virtual Internship",
    issuer: "AICTE - EduSkills",
    date: "Verified",
    description: "Worked on cleaning massive datasets, training classifiers using Scikit-Learn, evaluating predictions, and visualizing results.",
    skills: ["Machine Learning", "Scikit-Learn", "Data Cleaning", "Feature Engineering", "Model Evaluation"],
    hash: "SHA256: 8z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k4j3i2h1g0f9e8d7c6b5a4z3y2x1w0v9u",
    credentialId: "EDUSKILLS-AIML-2024-4491",
    duration: "10 Weeks Virtual Program",
    grade: "Certificate of Completion"
  },
  {
    title: "Cloud Virtual Internship",
    issuer: "AICTE - AWS Academy",
    date: "Verified",
    description: "Configured cloud infrastructure networks, microservices computing (EC2, Lambda), security permissions (IAM), and DB structures.",
    skills: ["AWS Cloud", "Amazon EC2", "AWS Lambda", "IAM Roles", "Cloud Security"],
    hash: "SHA256: 3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
    credentialId: "AWS-ACADEMY-2024-1102",
    duration: "6 Weeks Cloud Program",
    grade: "AWS Certified Intern"
  },
  {
    title: "Networking Virtual Internship",
    issuer: "AICTE - Juniper Networks",
    date: "Verified",
    description: "Studied packet-switching architectures, route diagnostics, security boundaries, and enterprise subnet structures.",
    skills: ["Networking Basics", "Juniper Routers", "Subnet Routing", "Packet Switching", "Diagnostics"],
    hash: "SHA256: 9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f",
    credentialId: "JUNIPER-NETWORKS-2024-9938",
    duration: "6 Weeks Program",
    grade: "Network Engineering Associate"
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<typeof certs[0] | null>(null);
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [matrixText, setMatrixText] = useState('');

  useEffect(() => {
    if (!selectedCert) return;

    playSound('open');

    // Simulate progress bar and sound ticks
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 4;
      if (currentProgress > 100) currentProgress = 100;
      setDecryptProgress(currentProgress);
      
      // Random binary/hex noise
      const chars = '0123456789ABCDEF01';
      let noise = '';
      for (let i = 0; i < 40; i++) {
        noise += chars[Math.floor(Math.random() * chars.length)];
      }
      setMatrixText(noise);
      playSound('type');

      if (currentProgress >= 100) {
        clearInterval(interval);
        playSound('click');
      }
    }, 40);

    return () => clearInterval(interval);
  }, [selectedCert]);

  const handleClose = () => {
    playSound('close');
    setSelectedCert(null);
    setDecryptProgress(0);
    setMatrixText('');
  };

  // Get status message based on decryption progress
  const getDecryptStatus = (progress: number) => {
    if (progress < 25) return 'ESTABLISHING ISSUER NODE CONNECTION...';
    if (progress < 50) return 'DOWNLOADING SECURITY KEY CERTIFICATES...';
    if (progress < 75) return 'DECRYPTING CRYPTOGRAPHIC SHA-256 HASH...';
    if (progress < 100) return 'PARSING METADATA AND ACQUIRED SKILLS...';
    return 'DECRYPTION COMPLETE. SECURE CONNECTION ESTABLISHED.';
  };

  return (
    <section
      id="certifications"
      className="relative py-24 select-none"
    >
      <div className="w-full max-w-4xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-wider uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>04 // CREDENTIAL DATABASE</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Certifications & Industry Internships
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Timeline List */}
        <div className="space-y-6 text-left">
          {certs.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onMouseEnter={() => playSound('tick')}
              onClick={() => setSelectedCert(c)}
              className="glass-panel glass-sweep hover:border-cyan-500/30 p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between border border-white/5 shadow-lg group relative overflow-hidden transition-all duration-300 cursor-pointer"
            >
              {/* Animated vertical border light */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-500 opacity-30 group-hover:opacity-100 transition-opacity" />

              <div className="flex-1 md:pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2 font-mono">
                  <span className="text-white text-sm md:text-base font-bold tracking-wide">
                    {c.title}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-2.5 h-2.5 mr-1" />
                    {c.date}
                  </span>
                </div>
                
                <div className="text-cyan-400/80 font-mono text-[10px] uppercase tracking-wider mb-2">
                  {c.issuer}
                </div>

                <p className="text-gray-400 text-xs leading-relaxed font-sans">
                  {c.description}
                </p>
                <div className="mt-3 text-[10px] text-cyan-400/60 font-mono group-hover:text-cyan-400 transition-colors">
                  &gt; Click to decrypt credential file
                </div>
              </div>

              {/* Decorative Right Badge */}
              <div className="hidden md:flex items-center justify-center p-3 rounded-full bg-white/2 border border-white/5 text-gray-500 group-hover:text-cyan-400 group-hover:bg-cyan-500/5 transition-all">
                <Award className="w-5 h-5" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Credential Decryption Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="w-full max-w-xl glass-panel-glow-purple border border-purple-500/20 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(157,78,221,0.15)] relative z-10 flex flex-col font-mono text-xs text-gray-200"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/40">
                <div className="flex items-center space-x-2 text-purple-400 font-mono text-[10px] tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-purple-500 animate-ping" />
                  <span>CREDENTIAL_DECRYPTOR_v2.0.1</span>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-full bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 space-y-6">
                
                {decryptProgress < 100 ? (
                  /* Decryption Loader View */
                  <div className="flex flex-col items-center justify-center py-10 space-y-6">
                    <Cpu className="w-12 h-12 text-cyan-400 animate-spin" />
                    
                    <div className="w-full max-w-xs bg-cyan-950/20 border border-cyan-500/20 rounded-full p-1 overflow-hidden">
                      <div 
                        className="h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-75"
                        style={{ width: `${decryptProgress}%` }}
                      />
                    </div>

                    <div className="text-center space-y-2 max-w-sm w-full">
                      <div className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold">
                        {getDecryptStatus(decryptProgress)}
                      </div>
                      <div className="text-[9px] text-purple-400/80 font-bold tracking-widest uppercase">
                        Protocol Code: {decryptProgress}%
                      </div>
                      <div className="text-[8px] text-gray-500 break-all p-2 rounded bg-black/40 border border-white/5 h-12 overflow-hidden flex items-center justify-center select-none font-bold">
                        {matrixText}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Decrypted Certificate Details View */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6 text-left"
                  >
                    {/* Status Seal */}
                    <div className="flex items-center space-x-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3.5 text-emerald-400">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                      <div className="text-[10px] tracking-wider leading-relaxed">
                        <span className="font-bold">DECRYPTION SUCCESSFUL // </span> 
                        THIS CREDENTIAL IS CRYPTOGRAPHICALLY SECURE & VERIFIED FROM CENTRAL HUB
                      </div>
                    </div>

                    {/* Metadata Grid */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[9px] uppercase tracking-wider text-purple-400">Credential Name</h3>
                        <p className="text-white text-sm font-bold tracking-wide font-sans mt-0.5">
                          {selectedCert.title}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="text-[9px] uppercase tracking-wider text-purple-400 flex items-center">
                            <Database className="w-3 h-3 mr-1 text-purple-500" /> Issuer Node
                          </h3>
                          <p className="text-gray-300 text-xs font-bold mt-1">
                            {selectedCert.issuer}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-[9px] uppercase tracking-wider text-purple-400 flex items-center">
                            <Calendar className="w-3 h-3 mr-1 text-purple-500" /> Period / Time
                          </h3>
                          <p className="text-gray-300 text-xs font-bold mt-1">
                            {selectedCert.duration}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h3 className="text-[9px] uppercase tracking-wider text-purple-400 flex items-center">
                            <Key className="w-3 h-3 mr-1 text-purple-500" /> Credential Key
                          </h3>
                          <p className="text-cyan-400 text-xs font-bold mt-1">
                            {selectedCert.credentialId}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-[9px] uppercase tracking-wider text-purple-400 flex items-center">
                            <Award className="w-3 h-3 mr-1 text-purple-500" /> Verification Score
                          </h3>
                          <p className="text-emerald-400 text-xs font-bold mt-1">
                            {selectedCert.grade}
                          </p>
                        </div>
                      </div>

                      {/* Hash Info */}
                      <div className="p-3 bg-black/40 border border-white/5 rounded-lg">
                        <h3 className="text-[9px] uppercase tracking-wider text-gray-400">Security Signature Hash</h3>
                        <p className="text-gray-500 text-[9px] break-all leading-tight mt-1">
                          {selectedCert.hash}
                        </p>
                      </div>

                      {/* Skills Acquired */}
                      <div>
                        <h3 className="text-[9px] uppercase tracking-wider text-purple-400 mb-2">Acquired Skill Domains</h3>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedCert.skills.map(s => (
                            <span 
                              key={s}
                              className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[9px] rounded font-bold uppercase tracking-wider"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Close Button inside modal */}
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleClose}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-mono text-[10px] uppercase tracking-wider font-bold rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(157,78,221,0.4)] transition-all duration-300 cursor-pointer"
                      >
                        Authorize & Close
                      </button>
                    </div>

                  </motion.div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
