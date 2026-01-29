
import React from 'react';

const PILLARS = [
  {
    category: "Intelligence & Prediction",
    status: "FORECASTING",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    features: [
      { name: "Failure Forecasting", desc: "Predicts incidents hours before they occur." },
      { name: "Blast-Radius Estimator", desc: "Simulates impact of deploys on downstream services." },
      { name: "Cost-Driven Risk Scoring", desc: "Ranks microservices by cost-to-reliability ratio." }
    ]
  },
  {
    category: "System Pro-active Protocols",
    status: "READY",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    features: [
      { name: "Incident Commander Protocol", desc: "Expert-monitored Slack workflows for role assignment." },
      { name: "Human-in-the-Loop Fixes", desc: "Dry-run previews and one-click undo safety." },
      { name: "Protocol Extraction", desc: "Converts expert actions into production-grade systems." }
    ]
  },
  {
    category: "Founder Economics",
    status: "SAVING",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75m0 3v.75m0 3v.75m0 3v.75m0 3V15m15 1.5v.75m1.125-3h.75m-3.375 0h.75m-3.375 0h.75m-3.375 0h.75m-3.375 0h.75M12 4.5l6.375 3-6.375 3L5.625 7.5 12 4.5z" />
      </svg>
    ),
    features: [
      { name: "Runway Guardrails", desc: "Connects infra spend to your remaining burn target." },
      { name: "Cloud Waste Detection", desc: "Expert engine proposes removal of zombie resources." },
      { name: "Revenue Impact Estimator", desc: "Models checkout failures into lost revenue units." }
    ]
  },
  {
    category: "System Memory",
    status: "LEARNING",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    features: [
      { name: "Incident Memory Graph", desc: "Graph database of patterns across historical failures." },
      { name: "Root Cause Ranking", desc: "Evidence-linked ranking of probable failure causes." },
      { name: "Expert Logic Mode", desc: "Plain-language reasoning behind system-managed decisions." }
    ]
  },
  {
    category: "Resilience & Test",
    status: "MONITORING",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l3 3m0 0l3-3m-3 3v-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: [
      { name: "Shadow Canary Deploy", desc: "Mirrors traffic to detect regressions pre-rollout." },
      { name: "Chaos-Lite Mode", desc: "Verifies runbooks via safe, controlled fault injection." },
      { name: "Business-Aware Policies", desc: "Never scale background jobs during peak hours." }
    ]
  },
  {
    category: "Trust & Safety",
    status: "SECURED",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    features: [
      { name: "Audit-Ready Timelines", desc: "Immutable logs of every expert-verified action taken." },
      { name: "Quiet Hours Intelligence", desc: "Silence trivialities; escalate only by founder rules." },
      { name: "Board-Ready Reporting", desc: "Growth-stage summaries for stakeholders." }
    ]
  }
];

export const Capabilities: React.FC = () => {
  return (
    <section id="capabilities" className="py-40 bg-[#030712] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-32 reveal-anim">
          <span className="mono text-indigo-400 text-[10px] font-black tracking-[0.6em] uppercase mb-8 block">Full Intelligence Suite</span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8">
            THE BRAIN THAT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">NEVER SLEEPS.</span>
          </h2>
          <p className="text-slate-500 text-xl font-medium max-w-2xl leading-relaxed">
            YourSRE is built to handle the chaos of hyper-growth. From predictive modeling
            to expert remediation, every module is designed for zero-trust startup environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PILLARS.map((pillar, i) => (
            <div
              key={i}
              className="p-[1px] rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent hover:from-indigo-500/30 transition-all duration-700 shadow-2xl reveal-anim spotlight-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[2.4rem] p-8 h-full flex flex-col">
                <div className="flex items-center justify-between mb-10">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shadow-inner">
                    {pillar.icon}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                    <span className="mono text-[8px] font-black text-slate-400 tracking-widest uppercase">{pillar.status}</span>
                  </div>
                </div>

                <h3 className="text-xl font-black text-white mb-8 tracking-tight">{pillar.category}</h3>

                <div className="space-y-6 flex-grow">
                  {pillar.features.map((item, idx) => (
                    <div key={idx} className="group cursor-default">
                      <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-1.5 group-hover:bg-indigo-500 transition-colors"></div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-200 mb-1 group-hover:text-indigo-400 transition-colors">{item.name}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                  <span className="text-[9px] mono font-bold text-slate-500 tracking-widest uppercase">Encryption: AES-256</span>
                  <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
