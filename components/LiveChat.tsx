import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  type: 'user' | 'agent-expert';
  text: string;
  timestamp: string;
}

const EXPERT_RESPONSES: Record<string, string> = {
  'pricing': "Analyzing your current infrastructure scale... Our 'Growth' tier starts at $2,400/mo, eliminating need for 2 full-time SRE hires.",
  'demo': "Initializing virtual staging environment... I can trigger a simulated failure for you. Type 'CHAOS' to begin.",
  'chaos': "PROTOCOL ACCEPTED. Injecting high-intensity failure mode into us-east-1. Watch the Scenario Simulator below.",
  'help': "I am the YourSRE Expert Agent. I monitor 14,000+ metrics per second. You can ask about ROI, SECURITY, or SYSTEM STATUS.",
  'default': "Neural reasoning in progress... Pattern recognized. How shall we optimize your reliability footprint today?"
};

export const LiveChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', type: 'agent-expert', text: "Hi! I am the YourSRE Expert Agent. Current fleet health is 99.998%. How can I assist your operations?", timestamp: 'Just now' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Expertise logic
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let responseText = EXPERT_RESPONSES.default;

      if (lowerText.includes('price') || lowerText.includes('cost')) responseText = EXPERT_RESPONSES.pricing;
      else if (lowerText.includes('demo') || lowerText.includes('trial')) responseText = EXPERT_RESPONSES.demo;
      else if (lowerText.includes('chaos')) {
        responseText = EXPERT_RESPONSES.chaos;
        window.dispatchEvent(new CustomEvent('trigger-chaos'));
      }
      else if (lowerText.includes('help')) responseText = EXPERT_RESPONSES.help;

      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent-expert',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-2xl shadow-indigo-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full animate-pulse"></span>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-50 w-[420px] h-[600px] bg-slate-900/95 border border-[var(--primary)]/30 rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-8 bg-gradient-to-br from-slate-900 to-indigo-950 border-b border-white/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none"></div>
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[var(--primary)]/20 border border-[var(--primary)]/40 rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-[var(--primary)]/20 rounded-full animate-ping"></div>
                    <svg className="w-7 h-7 text-[var(--primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-black uppercase text-xs tracking-widest">SRE_EXPERT_AGENT</h3>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                      <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Active_Reasoning</span>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-8 no-scrollbar scroll-smooth">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.type === 'agent-expert' ? 'bg-[var(--primary)] text-white' : 'bg-white/10 text-slate-400'
                    }`}>
                    {msg.type === 'agent-expert' ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    )}
                  </div>
                  <div className={`p-4 rounded-2xl max-w-[85%] ${msg.type === 'agent-expert' ? 'bg-white/5 border border-white/10 rounded-tl-none' : 'bg-[var(--primary)] text-white rounded-tr-none'
                    }`}>
                    <p className={`text-sm ${msg.type === 'agent-expert' ? 'text-slate-300' : 'text-white'} leading-relaxed font-medium`}>
                      {msg.text}
                    </p>
                    <span className={`text-[9px] mt-2 block uppercase font-bold tracking-widest ${msg.type === 'agent-expert' ? 'text-slate-600' : 'text-white/50'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {!isTyping && messages[messages.length - 1].type === 'agent-expert' && (
                <div className="flex gap-2 flex-wrap pt-4">
                  {['Pricing Model', 'Live Scenario', 'Technical Audit'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleSend(option)}
                      className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest rounded-none hover:bg-white/10 hover:border-white/20 transition-all"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input Overlay */}
            <div className="p-8 border-t border-white/5 bg-slate-900/50">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(inputText); }}
                className="flex gap-4 relative"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask for site override..."
                  className="flex-1 px-6 py-4 bg-black/40 border border-white/10 rounded-none text-white placeholder-slate-600 focus:outline-none focus:border-[var(--primary)]/50 text-sm mono"
                />
                <button
                  type="submit"
                  className="w-14 h-14 bg-white text-black hover:bg-slate-200 flex items-center justify-center transition-all active:scale-95 shrink-0"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
