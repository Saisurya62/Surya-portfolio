import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Bot, Sparkles } from 'lucide-react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

const suggestions = [
  "Who is Surya?",
  "What are his core skills?",
  "Tell me about his projects.",
  "How can I contact him?",
];

const getAIResponse = (input: string): string => {
  const query = input.toLowerCase();

  if (query.includes('who is') || query.includes('surya') || query.includes('about') || query.includes('summary')) {
    return "Parvthaneni Sai Surya Prakash is an AI & Full Stack Developer. Currently, he is a passionate AI & Data Science student focusing on building intelligent digital experiences and machine learning applications. He acts as a Team Lead for the Visionaries Program.";
  }
  if (query.includes('skill') || query.includes('language') || query.includes('stack') || query.includes('technolog')) {
    return "Surya's skillset spans multiple domains:\n\n• Programming: Python\n• Frontend: HTML, CSS, React\n• AI/ML: Machine Learning, Data Analytics, AI Tools\n• Cloud & Network: Cloud Computing, Networking\n• Soft Skills: Leadership (Team Lead - Visionaries Program), Problem Solving, Teamwork, Communication.";
  }
  if (query.includes('project') || query.includes('portfolio') || query.includes('traffic') || query.includes('email') || query.includes('care')) {
    return "He has built several high-impact projects:\n\n1. AI Based Traffic Management System: An AI system designed to optimize traffic signals and reduce congestion.\n2. Voice Based Email System: An accessibility-focused platform for physically challenged users.\n3. Civic Care: A smart civic issue reporting platform featuring real-time tracking.\n\nWhich one would you like to know more about?";
  }
  if (query.includes('traffic') || query.includes('congestion')) {
    return "The 'AI Based Traffic Management System' uses ML models to analyze camera feeds or simulated traffic density in real-time, dynamically adjusting green light durations to improve traffic flow and reduce commuter wait times.";
  }
  if (query.includes('voice') || query.includes('email') || query.includes('physically')) {
    return "The 'Voice Based Email System' enables hands-free email drafting, sending, and reading via precise speech-to-text and text-to-speech engine APIs, empowering visually or physically impaired users.";
  }
  if (query.includes('civic') || query.includes('care') || query.includes('reporting')) {
    return "The 'Civic Care' platform allows citizens to submit civic complaints (potholes, streetlights, waste). It incorporates real-time geolocation tracking, status dashboards, and automated notifications to civic authorities.";
  }
  if (query.includes('certificat') || query.includes('intern') || query.includes('nptel')) {
    return "Surya holds professional credentials including:\n• NPTEL Industrial IoT 4.0\n• AICTE Intelligent Automation Internship\n• AICTE AI-ML Internship\n• AICTE Cloud Internship\n• AICTE Networking Internship";
  }
  if (query.includes('experience') || query.includes('lead') || query.includes('visionar')) {
    return "Surya's leadership includes serving as Team Lead for the Visionaries Program, where he managed software delivery sprints. He is also a highly active member of the Photography Club, blending engineering with visual arts.";
  }
  if (query.includes('contact') || query.includes('email') || query.includes('hire') || query.includes('phone') || query.includes('linkedin') || query.includes('github')) {
    return "You can contact Surya via the contact form on this page. Alternatively, you can reach him directly at:\n\n• Email: saisuryaprakash578@gmail.com\n• Phone: +91 93903 23426\n• GitHub: https://github.com/Saisurya62\n• LinkedIn: https://www.linkedin.com/in/sai-surya-3b1683316";
  }
  if (query.includes('photo') || query.includes('camera') || query.includes('gallery')) {
    return "Surya is deeply passionate about photography! Check out his custom Cinematic Gallery on the website, featuring gorgeous landscape, street, and abstract compositions. He is also a Photography Club Member.";
  }

  return "I'm Surya's virtual double. I can tell you about his projects, skills, certifications, leadership experience, or how to get in touch with him. Try asking: 'What are his projects?' or 'What certifications does he hold?'";
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "System handshake established. Hello! I'm Surya's neural assistant interface. Ask me anything about his credentials, portfolio, or coding background.",
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep chat scrolled to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate thinking/typing delay
    setTimeout(() => {
      const response = getAIResponse(textToSend);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: response,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 850);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono select-none">
      {/* Floating Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 45 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white shadow-[0_4px_20px_rgba(0,210,255,0.4)] cursor-pointer hover:shadow-[0_0_30px_rgba(157,78,221,0.6)] transition-all duration-300 relative group"
          >
            <Sparkles className="w-5 h-5 absolute -top-1 -right-1 text-cyan-300 animate-pulse" />
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="w-[350px] md:w-[380px] h-[500px] rounded-2xl glass-panel-glow-purple border border-purple-500/30 flex flex-col shadow-[0_15px_40px_rgba(0,0,0,0.6)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0b0b0f] px-4 py-3 border-b border-purple-500/20 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white tracking-wider uppercase">Surya AI</h3>
                  <p className="text-[9px] text-cyan-400 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                    ONLINE | CLOUD CORE
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex items-start max-w-[85%] space-x-2">
                    {msg.sender === 'bot' && (
                      <div className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px]">
                        <Bot className="w-3 h-3" />
                      </div>
                    )}
                    <div
                      className={`p-3 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.sender === 'user'
                          ? 'bg-purple-600/30 text-purple-100 border border-purple-500/30 rounded-tr-none'
                          : 'bg-[#0f0f18]/80 text-cyan-100 border border-cyan-500/15 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-3 h-3" />
                    </div>
                    <div className="bg-[#0f0f18]/80 border border-cyan-500/15 p-3 rounded-xl rounded-tl-none flex space-x-1 items-center">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 flex flex-wrap gap-1.5 justify-start bg-black/20">
                {suggestions.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => handleSend(sug)}
                    className="text-[10px] text-cyan-400 hover:text-white bg-cyan-950/30 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-400/40 px-2.5 py-1 rounded-full transition-all duration-300 cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {/* Input area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputVal);
              }}
              className="p-3 border-t border-purple-500/20 bg-[#07070a]/90 flex items-center space-x-2"
            >
              <input
                type="text"
                placeholder="Ask about Surya..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 glass-input px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 hover:text-white transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
