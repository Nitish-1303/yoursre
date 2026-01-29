
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  currentRoute: string;
}

export const Logo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="0" fill="url(#logoGradient)" />
    <path d="M10 22L16 10L22 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 18H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="logoGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--primary)" />
        <stop offset="1" stopColor="var(--secondary)" />
      </linearGradient>
    </defs>
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ currentRoute }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'default' | 'tactical-green' | 'tactical-amber'>('default');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cycleTheme = () => {
    const themes: ('default' | 'tactical-green' | 'tactical-amber')[] = ['default', 'tactical-green', 'tactical-amber'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    const nextTheme = themes[nextIndex];
    setTheme(nextTheme);
    if (nextTheme === 'default') {
      document.body.removeAttribute('data-theme');
    } else {
      document.body.setAttribute('data-theme', nextTheme);
    }
  };

  const navLinks = [
    { label: 'Platform', href: '#product' },
    { label: 'Expert Overrides', href: '#expert-terminal' },
    { label: 'Security', href: '#security' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 ${isScrolled ? 'py-4' : 'py-10'}`}>
      <div className={`container mx-auto max-w-7xl flex items-center justify-between px-10 py-4 transition-all duration-700 ${isScrolled ? 'glass shadow-2xl border-white/10' : 'bg-transparent'}`}>
        <a href="#home" className="flex items-center gap-4 group">
          <Logo className="w-10 h-10 transition-transform group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white leading-none">YourSRE</span>
            <span className="text-[9px] text-[var(--primary)] font-bold tracking-widest uppercase">Reliability Intelligence</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-14">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[12px] font-black tracking-[0.2em] transition-all uppercase hover:text-[var(--primary)] ${currentRoute === link.href ? 'text-[var(--primary)]' : 'text-slate-400'}`}
            >
              {link.label}
            </a>
          ))}

          {/* Tactical Theme Toggle */}
          <button
            onClick={cycleTheme}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all group relative"
            title="Change Visual Mode"
          >
            <div className={`w-3 h-3 rounded-full transition-all duration-500 ${theme === 'default' ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]' :
              theme === 'tactical-green' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' :
                'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
              }`}></div>
            <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[8px] font-bold text-white uppercase tracking-widest bg-slate-900 px-2 py-1 border border-white/10">
              {theme === 'default' ? 'Classic' : theme === 'tactical-green' ? 'Emerald' : 'Amber'}
            </span>
          </button>
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-black text-[12px] font-black rounded-xl hover:bg-indigo-50 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-95 uppercase tracking-widest"
          >
            Get Started
          </a>
        </div>

        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};
