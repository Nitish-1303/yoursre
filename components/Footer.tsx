
import React from 'react';
import { Logo } from './Navbar';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030712] border-t border-white/5 pt-32 pb-12 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-24">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-4 mb-8 group">
              <Logo className="w-12 h-12 transition-transform group-hover:rotate-6 duration-500" />
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter text-white">YourSRE</span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Building a more reliable web.</span>
              </div>
            </a>
            <p className="text-slate-500 max-w-sm mb-10 leading-relaxed font-medium">
              We help startups scale their infrastructure with confidence. Built by engineers who believe reliability shouldn't be a luxury.
              <span className="block mt-4 text-indigo-400/80 text-xs font-black tracking-[0.2em] uppercase">Based in SF & London • Remote First</span>
            </p>
            <div className="flex gap-5">
              <a href="https://twitter.com/yoursre" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-500/20 transition-all border border-white/5">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
              </a>
              <a href="https://github.com/yoursre" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-500/20 transition-all border border-white/5">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-sm tracking-widest uppercase mb-8">Product</h4>
            <ul className="space-y-5 text-sm font-bold">
              <li><a href="#core-features" className="text-slate-500 hover:text-indigo-400 transition-colors">Platform</a></li>
              <li><a href="#integrations" className="text-slate-500 hover:text-indigo-400 transition-colors">Integrations</a></li>
              <li><a href="#pricing" className="text-slate-500 hover:text-indigo-400 transition-colors">Pricing</a></li>
              <li><a href="#release-notes" className="text-slate-500 hover:text-indigo-400 transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm tracking-widest uppercase mb-8">Company</h4>
            <ul className="space-y-5 text-sm font-bold">
              <li><a href="#about" className="text-slate-500 hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#careers" className="text-slate-500 hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="#support" className="text-slate-500 hover:text-indigo-400 transition-colors">Support</a></li>
              <li><a href="#press" className="text-slate-500 hover:text-indigo-400 transition-colors">Newsroom</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm tracking-widest uppercase mb-8">Legal</h4>
            <ul className="space-y-5 text-sm font-bold">
              <li><a href="#privacy" className="text-slate-500 hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="text-slate-500 hover:text-indigo-400 transition-colors">Terms of Service</a></li>
              <li><a href="#cookie-policy" className="text-slate-500 hover:text-indigo-400 transition-colors">Cookie Policy</a></li>
              <li><a href="#gdpr" className="text-slate-500 hover:text-indigo-400 transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <p className="text-[11px] font-bold text-slate-600 tracking-wider">
              &copy; {currentYear} YourSRE, Inc.
            </p>
            <div className="h-4 w-px bg-white/5 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-black text-slate-700 tracking-[0.2em]">Status</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] text-emerald-500/80 font-black tracking-widest uppercase">All systems normal</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#030712] bg-slate-800 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=sre${i}`} alt="Founder" className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair" />
                </div>
              ))}
            </div>
            <span className="text-[10px] font-black text-slate-600 tracking-widest uppercase">Used by 42+ High-Growth Teams</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
