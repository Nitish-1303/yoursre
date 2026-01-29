import React from 'react';
import { SectionHeader } from './shared/SectionHeader';

const FEATURES = [
  {
    title: "Anomaly Reasoning",
    desc: "Our engine doesn't just alert; it traces metrics back to root causes using service topology to identify issues before they impact your users.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
    ),
    badge: "Smart Analysis",
    grid: "md:col-span-2"
  },
  {
    title: "Self-Healing",
    desc: "Intelligent cluster scaling, cache management, and traffic rerouting triggered by high-precision system telemetry.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    ),
    badge: "Expert Autopilot",
    grid: "md:col-span-1"
  },
  {
    title: "Automated Postmortems",
    desc: "Human-grade incident reports generated in seconds. Includes high-fidelity timelines, impact metrics, and preventative actions.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
    ),
    badge: "Reporting",
    grid: "md:col-span-1"
  },
  {
    title: "Economic Guardrails",
    desc: "Align infrastructure spend with business goals. We optimize over-provisioned nodes and handle non-critical batch jobs to keep your burn rate healthy.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    ),
    badge: "Cost Optimization",
    grid: "md:col-span-2"
  },
  {
    title: "Predictive Scaling",
    desc: "Forecasting that predicts traffic spikes and scales infrastructure proactively. Never be caught off-guard by viral moments or seasonal peaks.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
    ),
    badge: "Forecasting",
    grid: "md:col-span-1"
  },
  {
    title: "Chaos Engineering",
    desc: "Automated fault injection tests your resilience. Safely simulate failures to validate your disaster recovery plans before you need them.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
    ),
    badge: "Resilience",
    grid: "md:col-span-1"
  }
];

export const Features: React.FC = () => {
  return (
    <section id="product" className="py-56 bg-[#020617] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeader
          align="left"
          badge="Platform Capabilities"
          title={<>BUILT FOR THE <br /><span className="text-slate-600">NEXT DECADE.</span></>}
          subtitle="YourSRE handles the heavy lifting of reliability. We provide the expert logic that monitors, remediates, and optimizes your infrastructure at scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className={`p-14 rounded-3xl bg-slate-900/30 border border-white/5 transition-all duration-700 group reveal-anim spotlight-card shadow-2xl ${f.grid}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex justify-between items-start mb-20 relative z-10">
                <div className="w-24 h-24 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] transition-all duration-500 rounded-2xl">
                  {f.icon}
                </div>
                <span className="px-4 py-2 border border-white/10 text-[10px] font-black text-slate-500 tracking-widest group-hover:text-indigo-400 transition-colors uppercase rounded-full">
                  {f.badge}
                </span>
              </div>

              <h3 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter group-hover:translate-x-2 transition-transform relative z-10">
                {f.title}
              </h3>
              <p className="text-slate-500 text-xl leading-relaxed font-medium group-hover:text-slate-300 transition-colors relative z-10">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
