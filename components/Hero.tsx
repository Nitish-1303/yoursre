import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#020617]">
      {/* Handcrafted Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="grid-bg absolute inset-0"></div>

        {/* Subtle Vertical Accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-indigo-500/0 via-indigo-500/10 to-indigo-500/0"></div>

        {/* Subtle Side Metadata - More Human */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-20 items-start opacity-20">
          <div className="hud-text [writing-mode:vertical-lr] rotate-180">Protocol_v4.2.0</div>
          <div className="flex flex-col gap-2">
            <div className="w-1 h-1 bg-indigo-500"></div>
            <div className="w-1 h-8 bg-indigo-500/20"></div>
            <div className="w-1 h-1 bg-indigo-500"></div>
          </div>
          <div className="hud-text [writing-mode:vertical-lr] rotate-180 text-emerald-500">System_Healthy</div>
        </div>

        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-20 items-end opacity-20 text-right">
          <div className="hud-text [writing-mode:vertical-lr]">Global_Traffic: Nominal</div>
          <div className="flex flex-col gap-2">
            <div className="w-1 h-1 bg-indigo-500"></div>
            <div className="w-1 h-8 bg-indigo-500/20"></div>
            <div className="w-1 h-1 bg-indigo-500"></div>
          </div>
          <div className="hud-text [writing-mode:vertical-lr]">EST. 2024</div>
        </div>

        {/* Impact Metrics HUD */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-12 glass px-10 py-5 border-white/5 opacity-40 hover:opacity-100 transition-opacity duration-1000 group">
          {[
            { label: 'Runway Guarded', val: '+42 Days', color: 'text-emerald-500' },
            { label: 'Anomalies Caught', val: '1,248', color: 'text-white' },
            { label: 'Response Time', val: '< 2.4m', color: 'text-indigo-400' }
          ].map((s, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col">
                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1 group-hover:text-slate-400 transition-colors">{s.label}</span>
                <span className={`text-xl font-black ${s.color} tracking-tight`}>{s.val}</span>
              </div>
              {i < 2 && <div className="w-px h-8 bg-white/10"></div>}
            </React.Fragment>
          ))}
        </div>

        {/* Dynamic Core Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[700px] bg-indigo-600 opacity-[0.05] blur-[180px] rounded-full"></div>

        {/* Heartbeat Animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 hidden lg:block">
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.1, 0.25, 0.1]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-96 h-96 bg-indigo-500 blur-[120px] rounded-full"
          />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-7xl mx-auto">
          {/* Hand-selected Badge */}
          <div className="reveal-anim inline-flex items-center gap-4 px-5 py-2.5 rounded-full border border-white/10 glass mb-16 shadow-2xl">
            <span className="flex items-center gap-3">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              <span className="mono text-[10px] font-black text-white uppercase tracking-[0.3em]">Reliability Protocol Active</span>
            </span>
            <div className="w-px h-4 bg-white/10"></div>
            <span className="mono text-[10px] font-bold text-slate-500 tracking-widest">SRE FOR STARTUPS</span>
          </div>

          <h1 className="reveal-anim text-8xl md:text-[11rem] font-black text-white mb-12 tracking-tighter leading-[0.85] text-gradient">
            CODE <br />
            <span className="italic font-light text-slate-500 underline decoration-indigo-500/20">FEARLESS.</span>
          </h1>

          <p className="reveal-anim text-xl md:text-2xl text-slate-400 mb-20 max-w-4xl mx-auto leading-relaxed font-medium" style={{ transitionDelay: '0.1s' }}>
            We stop infrastructure failures <span className="text-white">before they happen</span>.
            The dedicated reliability engineer that scales with your startup, not your headcount.
          </p>

          <div className="reveal-anim flex flex-col sm:flex-row items-center justify-center gap-8 mb-40" style={{ transitionDelay: '0.2s' }}>
            <a href="#contact" className="group relative w-full sm:w-auto px-16 py-7 bg-white text-black font-black text-lg rounded-xl transition-all hover:bg-slate-100 hover:shadow-[0_0_80px_rgba(255,255,255,0.1)] active:scale-95 overflow-hidden">
              <span className="relative z-10 tracking-tighter uppercase font-black">Get Started</span>
            </a>
            <a href="#product" className="group w-full sm:w-auto px-16 py-7 glass text-white font-black text-lg rounded-xl transition-all hover:bg-white/5 active:scale-95 border-white/10">
              <span className="flex items-center gap-4 tracking-tighter uppercase font-black">
                Explore Platform
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
            </a>
          </div>

          {/* Infrastructure Partners */}
          <div className="reveal-anim pt-16 border-t border-white/5 flex flex-col items-center gap-12" style={{ transitionDelay: '0.3s' }}>
            <span className="hud-text text-slate-500">Native Multi-Cloud Orchestration</span>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-30 grayscale hover:opacity-100 transition-all duration-700">
              <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="h-6 invert dark:invert-0" />
              <img src="https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg" alt="GCP" className="h-10" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg" alt="K8s" className="h-10" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg" alt="GitHub" className="h-10 invert dark:invert-0" />
              <img src="https://www.vectorlogo.zone/logos/datadoghq/datadoghq-icon.svg" alt="Datadog" className="h-9" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
