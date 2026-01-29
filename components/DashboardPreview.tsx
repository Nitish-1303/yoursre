
import React, { useState, useEffect } from 'react';

type Tab = 'overview' | 'incidents' | 'costs' | 'automation';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Telemetry', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z' },
  { id: 'incidents', label: 'Failures', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3' },
  { id: 'costs', label: 'Economics', icon: 'M12 8c-1.657 0-3 .895-3 2' },
  { id: 'automation', label: 'Systems', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
];

const LOG_ENTRIES = [
  "[14:22:04] INFO: Anomaly detection scanning cluster_region: us-east-1a",
  "[14:22:05] WARN: Latency spike detected in 'checkout-service' (+142ms)",
  "[14:22:07] INFO: Expert reasoning triggered: Root cause -> RDS Connection Pool Exhaustion",
  "[14:22:10] ACTION: Proposing automated vertical scale for 'db-primary'...",
  "[14:22:12] STATUS: Awaiting Slack confirmation from founder_id: 001",
  "[14:22:15] LOG: Scaling event initiated. Blast radius -> Isolated."
];

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [logIndex, setLogIndex] = useState(0);
  const [isStressTesting, setIsStressTesting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex(prev => (prev + 1) % LOG_ENTRIES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const triggerStressTest = () => {
    setIsStressTesting(true);
    setTimeout(() => {
      setIsStressTesting(false);
    }, 4000);
  };

  return (
    <section id="demo" className="py-48 bg-[#020617] relative overflow-hidden">
      {/* Background Pulse during Stress Test */}
      {isStressTesting && (
        <div className="absolute inset-0 bg-red-500/5 animate-pulse z-0"></div>
      )}

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-32 reveal-anim">
          <span className="hud-text mb-8 block">Control Plane V3.0</span>
          <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-10 leading-none">THE EXPERT <span className="italic text-slate-500 underline decoration-indigo-500/20">SYSTEM.</span></h2>
          <p className="text-slate-400 text-2xl font-medium max-w-3xl mx-auto leading-relaxed mb-12">
            A unified environment for technical teams. Predict, resolve, and optimize in a single recursive interface.
          </p>

          <button
            onClick={triggerStressTest}
            disabled={isStressTesting}
            className={`px-8 py-4 border font-black text-xs tracking-widest uppercase transition-all duration-500 active:scale-95
               ${isStressTesting ? 'border-red-500 text-red-500 animate-pulse' : 'border-indigo-500/30 text-indigo-400 hover:border-indigo-500 hover:bg-indigo-500/10'}`}
          >
            {isStressTesting ? 'Remediating Critical Failure...' : 'Simulate Infrastructure Outage'}
          </button>
        </div>

        <div className={`max-w-7xl mx-auto relative reveal-anim transition-all duration-700 ${isStressTesting ? 'scale-[1.01] -rotate-1' : ''}`}>
          {/* Shell Frame */}
          <div className="p-[1px] rounded-none bg-gradient-to-br from-white/10 via-white/5 to-indigo-500/30 shadow-[0_60px_120px_rgba(0,0,0,0.9)] spotlight-card">
            <div className={`bg-[#0b0f1a] rounded-none flex flex-col md:flex-row h-[850px] overflow-hidden border border-white/5 z-10 relative transition-colors duration-500 ${isStressTesting ? 'border-red-500/50 shadow-[0_0_100px_rgba(239,68,68,0.2)]' : ''}`}>

              {/* Sidebar HUD */}
              <aside className="w-full md:w-72 border-r border-white/5 flex flex-col p-10 bg-slate-900/50 backdrop-blur-3xl">
                <div className="flex items-center gap-4 mb-20">
                  <div className={`w-12 h-12 rounded-none flex items-center justify-center transition-all duration-500 shadow-[0_0_40px_rgba(99,102,241,0.4)] ${isStressTesting ? 'bg-red-600 shadow-red-500/50' : 'bg-indigo-600'}`}>
                    <svg className={`w-7 h-7 text-white transition-transform ${isStressTesting ? 'animate-bounce' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <span className="font-black text-2xl text-white tracking-tighter uppercase">YourSRE</span>
                </div>

                <nav className="space-y-2 flex-grow">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={`w-full flex items-center gap-5 px-5 py-4 transition-all duration-300 text-left font-black text-xs uppercase tracking-widest
                        ${activeTab === t.id ? 'bg-indigo-600 text-white shadow-2xl' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={t.icon} /></svg>
                      {t.label}
                    </button>
                  ))}
                </nav>

                <div className="mt-12 pt-10 border-t border-white/5">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-2 h-2 rounded-full dot-pulse ${isStressTesting ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                    <span className="hud-text">{isStressTesting ? 'Critical Alert Logged' : 'Network Mesh Active'}</span>
                  </div>
                  <div className="text-[11px] font-bold text-white bg-black/40 p-5 border border-white/5 mono">
                    <span className="text-slate-500 uppercase">Nodes:</span> 512<br />
                    <span className="text-slate-500 uppercase">Latency:</span> {isStressTesting ? '142ms' : '0.12ms'}<br />
                    <span className="text-slate-500 uppercase">Load:</span> {isStressTesting ? '94.2%' : '14.2%'}
                  </div>
                </div>
              </aside>

              {/* Main IDE-style Viewport */}
              <div className="flex-grow flex flex-col bg-[#020617]/40">
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-slate-900/60 backdrop-blur-xl">
                  <div className="flex items-center gap-6">
                    <span className={`text-[10px] font-black border px-3 py-1 mono transition-colors duration-500 ${isStressTesting ? 'text-red-400 border-red-500/40 bg-red-500/5' : 'text-indigo-400 border-indigo-500/40 bg-indigo-500/5'}`}>
                      {isStressTesting ? 'INCIDENT_ACTIVE' : 'PROD_ENV_ALPHA'}
                    </span>
                    <span className="hud-text opacity-100 text-slate-300">{activeTab}</span>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="hidden lg:flex flex-col items-end">
                      <span className={`mono text-[9px] transition-colors ${isStressTesting ? 'text-red-500' : 'text-slate-500'}`}>PACKET_LOSS: {isStressTesting ? '2.40%' : '0.00%'}</span>
                      <span className="mono text-[9px] text-emerald-500">THROUGHPUT: 1.4 GB/s</span>
                    </div>
                    <div className="w-10 h-10 rounded-none bg-slate-800 border border-white/10 flex items-center justify-center text-[10px] font-black tracking-tighter">ADMIN</div>
                  </div>
                </header>

                <main className="flex-grow p-12 overflow-y-auto no-scrollbar">
                  {/* Primary Stat HUD */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                    {[
                      { label: 'System Uptime', value: isStressTesting ? '92.140%' : '99.998%', color: isStressTesting ? 'text-red-400' : 'text-emerald-400', meta: 'Global Avg' },
                      { label: 'Active Alerts', value: isStressTesting ? '07' : '00', color: isStressTesting ? 'text-amber-400' : 'text-white', meta: 'Last 24h' },
                      { label: 'Avg MTTR', value: '2.4m', color: 'text-indigo-400', meta: 'Expert Resolved' },
                    ].map((stat, i) => (
                      <div key={i} className={`bg-slate-900/50 p-10 border shadow-inner group relative overflow-hidden transition-all duration-500 ${isStressTesting && i === 0 ? 'border-red-500/50 scale-[1.02]' : 'border-white/5'}`}>
                        <div className="absolute top-0 right-0 p-5 opacity-5 group-hover:opacity-20 transition-opacity">
                          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        </div>
                        <span className="hud-text mb-6 block text-slate-400">{stat.label}</span>
                        <div className={`text-5xl font-black ${stat.color} mb-3 tracking-tighter transition-colors`}>{stat.value}</div>
                        <span className="text-[10px] mono font-bold text-slate-600 uppercase tracking-widest">{stat.meta}</span>
                      </div>
                    ))}
                  </div>

                  {/* Live Terminal HUD */}
                  <div className={`bg-black/60 border p-12 h-96 flex flex-col shadow-2xl transition-all duration-500 ${isStressTesting ? 'border-red-500/30' : 'border-white/5'}`}>
                    <div className="flex items-center justify-between mb-10 pb-4 border-b border-white/5">
                      <h4 className="hud-text opacity-100 text-slate-300">Expert-Led Reasoning Pipeline</h4>
                      <span className={`mono text-[10px] animate-pulse tracking-[0.3em] transition-colors ${isStressTesting ? 'text-red-500' : 'text-indigo-500'}`}>
                        {isStressTesting ? 'ANOMALY_ESCALATION' : 'LIVE_ORCHESTRATION'}
                      </span>
                    </div>
                    <div className="flex-grow space-y-5 mono text-[12px] overflow-hidden">
                      {isStressTesting ? (
                        <div className="flex gap-6 py-1 translate-x-2 border-l-2 border-red-500 pl-4 bg-red-500/5 animate-pulse">
                          <span className="shrink-0 text-red-700">[CRITICAL]</span>
                          <span className="text-red-400 font-bold">
                            THREAT DETECTED: UNUSUAL LATENCY IN us-east-1. REASONING...
                          </span>
                        </div>
                      ) : null}
                      {LOG_ENTRIES.slice(0, logIndex + 1).map((log, i) => (
                        <div key={i} className={`flex gap-6 py-1 transition-all duration-700 ${i === logIndex ? 'translate-x-2 border-l-2 border-indigo-500 pl-4' : 'opacity-40'}`}>
                          <span className="shrink-0 text-slate-700">[{i.toString().padStart(2, '0')}]</span>
                          <span className={log.includes('WARN') ? 'text-amber-400' : log.includes('ACTION') ? 'text-indigo-400 font-black' : 'text-slate-300'}>
                            {log}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
