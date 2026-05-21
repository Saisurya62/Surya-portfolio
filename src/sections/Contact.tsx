import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, ShieldAlert } from 'lucide-react';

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Email is invalid";
    }
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
    } else {
      setErrors({});
      setSubmitted(true);
      // Reset form
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 select-none tech-grid"
    >
      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-wider uppercase">
            <Mail className="w-3.5 h-3.5" />
            <span>07 // SECURE CHANNEL</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Initiate Contact Handshake
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
          
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex flex-col justify-between text-left space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-white text-lg font-mono font-bold tracking-wide">
                Direct Channels
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                Connect with me for contract work, internship opportunities, or general system inquiries. I usually respond within 12 cycles.
              </p>
            </div>

            {/* Contacts list */}
            <div className="space-y-4 font-mono text-xs">
              <a
                href="mailto:saisuryaprakash578@gmail.com"
                className="flex items-center space-x-4 p-4 rounded-xl glass-panel border-white/5 hover:border-cyan-500/20 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/25 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-gray-500 block uppercase tracking-widest text-[9px]">EMAIL</span>
                  <span className="text-gray-200 group-hover:text-cyan-400 transition-colors">saisuryaprakash578@gmail.com</span>
                </div>
              </a>

              <a
                href="tel:+919390323426"
                className="flex items-center space-x-4 p-4 rounded-xl glass-panel border-white/5 hover:border-purple-500/20 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:bg-purple-500/25 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-gray-500 block uppercase tracking-widest text-[9px]">SECURE PHONE</span>
                  <span className="text-gray-200 group-hover:text-purple-400 transition-colors">+91 93903 23426</span>
                </div>
              </a>
            </div>

            {/* Social Grid */}
            <div className="flex items-center space-x-3">
              <a
                href="https://www.linkedin.com/in/sai-surya-3b1683316?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg glass-panel border-white/5 hover:border-cyan-500/30 text-gray-400 hover:text-cyan-400 transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(0,210,255,0.2)]"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/Saisurya62"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg glass-panel border-white/5 hover:border-purple-500/30 text-gray-400 hover:text-purple-400 transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(157,78,221,0.2)]"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 glass-panel border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-center shadow-2xl relative"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center space-y-4 py-12 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="text-white text-base font-mono font-bold tracking-wide">
                  Transmission Sent
                </h3>
                <p className="text-gray-400 text-xs font-sans max-w-xs">
                  Handshake established. Your data packet has been successfully queued in the system.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left font-mono">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-500 tracking-wider block uppercase">Sender Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full glass-input px-3.5 py-2.5 text-xs"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 flex items-center">
                        <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-500 tracking-wider block uppercase">Return Address</label>
                    <input
                      type="text"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. name@server.com"
                      className="w-full glass-input px-3.5 py-2.5 text-xs"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 flex items-center">
                        <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 tracking-wider block uppercase">Subject Header</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Project Proposal"
                    className="w-full glass-input px-3.5 py-2.5 text-xs"
                  />
                  {errors.subject && (
                    <span className="text-[10px] text-red-400 flex items-center">
                      <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-500 tracking-wider block uppercase">Payload Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or query details..."
                    className="w-full glass-input px-3.5 py-2.5 text-xs resize-none"
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 flex items-center">
                      <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-95 text-white text-xs uppercase tracking-wider font-bold shadow-[0_4px_20px_rgba(0,210,255,0.2)] hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT PACKET</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
