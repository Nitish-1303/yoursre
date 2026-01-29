
import React from 'react';

const TRUST_PILLARS = [
  {
    title: "SOC2 Type II",
    desc: "Annual third-party audits confirming our commitment to the highest security, availability, and confidentiality standards.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: "GDPR & CCPA",
    desc: "Fully compliant with global privacy regulations. Your data never leaves your region, and we strictly follow 'Privacy by Design' principles.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    )
  },
  {
    title: "End-to-End Encryption",
    desc: "All traffic is TLS 1.3 encrypted. Sensitive credentials are stored in hardware security modules (HSM) using AES-256-GCM.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    )
  },
  {
    title: "Read-Only Default",
    desc: "YourSRE operates on a least-privilege model. We only request write access for remediation workflows after explicit founder approval.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h4m10-11V7a2 2 0 00-2-2h-2V3a2 2 0 00-2-2H8a2 2 0 00-2 2v2H4a2 2 0 00-2 2v3a2 2 0 002 2h16a2 2 0 002-2z" />
      </svg>
    )
  }
];

export const Security: React.FC = () => {
  return (
    <section id="security" className="py-48 bg-[#030712] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-32 reveal-anim">
          <span className="mono text-indigo-400 text-[10px] font-black tracking-[0.5em] uppercase mb-6 block">Trust & Governance</span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-8">BUILT FOR <span className="italic text-indigo-500">PARANOID</span> TEAMS.</h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-2xl mx-auto">
            We don't just monitor your infra—we safeguard your business integrity. 
            Security isn't a feature; it's our core architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden mb-24 reveal-anim">
          {TRUST_PILLARS.map((p, i) => (
            <div key={i} className="bg-[#0b0f1a] p-12 hover:bg-slate-900 transition-colors duration-500 group">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-8 group-hover:scale-110 transition-transform duration-500">
                {p.icon}
              </div>
              <h3 className="text-xl font-black text-white mb-4 tracking-tight">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium group-hover:text-slate-400 transition-colors">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto glass p-12 rounded-[2.5rem] border-white/5 reveal-anim">
          <div className="flex flex-col md:flex-row gap-12 items-center">
             <div className="md:w-1/2">
                <h4 className="text-white font-black text-2xl mb-4 tracking-tight">Legal & Privacy Hub</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium mb-6">
                  Review our data processing agreements, terms of service, and 
                  compliance documentation in our centralized portal.
                </p>
                <div className="flex flex-wrap gap-4">
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] mono font-black text-slate-400 tracking-widest uppercase">Privacy Shield 2.0</span>
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] mono font-black text-slate-400 tracking-widest uppercase">HIPAA Ready</span>
                </div>
             </div>
             <div className="md:w-1/2 flex flex-col gap-3">
                <button className="w-full py-4 px-6 bg-white text-black font-black text-sm rounded-xl hover:scale-105 transition-all">Download Terms of Service</button>
                <button className="w-full py-4 px-6 bg-slate-800 text-white font-black text-sm rounded-xl hover:bg-slate-700 transition-all">Privacy Policy PDF</button>
                <button className="w-full py-4 px-6 bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-black text-sm rounded-xl hover:bg-indigo-600/30 transition-all">Request Security Pack</button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
