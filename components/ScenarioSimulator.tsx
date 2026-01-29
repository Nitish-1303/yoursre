
import React, { useState, useEffect, useRef } from 'react';

type ScenarioType = 'BILL_SPIKE' | 'DB_DEADLOCK' | 'CANARY_FAIL' | 'IDLE_WASTE';

interface Scenario {
  id: ScenarioType;
  title: string;
  trigger: string;
  impact: string;
  remedy: string;
  icon: React.ReactNode;
  color: string;
  threatLevel: string;
  region: string;
  blastRadius: number; // 1-10
  probability: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'BILL_SPIKE',
    title: 'Cost Overflow',
    trigger: 'Recursive compute loop detected in us-east-1.',
    impact: 'Estimated $14,000 burn per hour if uncontained.',
    remedy: 'Safety override engaged. Throttling affected VPC endpoints.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'red',
    threatLevel: 'CRITICAL',
    region: 'US-EAST-1 (N. VIRGINIA)',
    blastRadius: 9,
    probability: 'HIGH'
  },
  {
    id: 'DB_DEADLOCK',
    title: 'Database Deadlock',
    trigger: 'Unoptimized migration blocking Primary RDS cluster.',
    impact: 'Checkout success rate dropped to 0%.',
    remedy: 'Terminating blocking sessions. Auto-reverting PR #442.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    color: 'amber',
    threatLevel: 'SEVERE',
    region: 'EU-WEST-1 (IRELAND)',
    blastRadius: 7,
    probability: 'MED'
  },
  {
    id: 'CANARY_FAIL',
    title: 'Failed Deployment',
    trigger: 'v2.1.0 rollout showing 4% increase in latency.',
    impact: 'SLA risk for high-priority enterprise accounts.',
    remedy: 'Immediate rollback to v2.0.9. Deployment pipeline paused.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    color: 'indigo',
    threatLevel: 'WARNING',
    region: 'ASIA-SOUTH-1 (MUMBAI)',
    blastRadius: 3,
    probability: 'LOW'
  },
  {
    id: 'IDLE_WASTE',
    title: 'Resource Leak',
    trigger: 'Orphaned EBS volumes & idle staging cluster detected.',
    impact: '$2,400 monthly burn on non-production assets.',
    remedy: 'Creating final snapshots and decommissioning resources.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    ),
    color: 'emerald',
    threatLevel: 'OPTIMIZE',
    region: 'US-WEST-2 (OREGON)',
    blastRadius: 1,
    probability: 'HIGH'
  }
];

const NeuralRadar = ({ active }: { active: boolean }) => (
  <div className={`relative w-48 h-48 flex items-center justify-center ${active ? 'opacity-100 scale-110' : 'opacity-20'} transition-all duration-1000`}>
    <div className="absolute inset-0 border border-indigo-500/20 rounded-full"></div>
    <div className="absolute inset-4 border border-indigo-500/10 rounded-full"></div>
    <div className="absolute inset-10 border border-indigo-500/5 rounded-full"></div>
    {/* The Sweep */}
    <div className={`absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent rounded-full ${active ? 'animate-radar-sweep' : ''}`}></div>
    {/* Center Point */}
    <div className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,1)]' : 'bg-slate-800'}`}></div>
    <style>{`
      @keyframes radar-sweep {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .animate-radar-sweep { animation: radar-sweep 4s linear infinite; }
    `}</style>
  </div>
);

export const ScenarioSimulator: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isChaos, setIsChaos] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const logEndRef = useRef<HTMLDivElement>(null);

  const runSimulation = (scenario: Scenario) => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveScenario(scenario);
    setLogs([]);
    setConfidence(0);

    const steps = [
      `Authenticating as SRE_LEAD_01...`,
      `Scanning infrastructure mesh in ${scenario.region}`,
      `ISSUE DETECTED: ${scenario.trigger}`,
      `Analyzing blast radius: ${scenario.blastRadius}/10. Risk: ${scenario.probability}`,
      `Running heuristic analysis on system historicals...`,
      `REMEDIATION: ${scenario.remedy}`,
      `Stabilization check in progress... Cluster state: HEALTHY`,
      `INCIDENT RESOLVED: Postmortem generated and runway secured.`
    ];

    steps.forEach((step, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, step]);
        setConfidence(Math.min(100, (i + 1) * 12.5));
        if (i === steps.length - 1) setIsSimulating(false);
      }, i * 650);
    });
  };

  useEffect(() => {
    const handleRemoteChaos = () => triggerChaos();
    window.addEventListener('trigger-chaos', handleRemoteChaos);
    return () => window.removeEventListener('trigger-chaos', handleRemoteChaos);
  }, []);

  const triggerChaos = () => {
    if (isSimulating) return;
    setIsChaos(true);
    const randomScenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
    runSimulation({
      ...randomScenario,
      title: "SYSTEM_WIDE_FAILURE",
      threatLevel: "OMNIPOTENT"
    });
    setTimeout(() => setIsChaos(false), 5000);
  };

  return (
    <section className="py-56 bg-[#020617] relative overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-stretch">

          {/* Diagnostic Selector Panel */}
          <div className="lg:w-[40%] reveal-anim">
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-px bg-indigo-500/50"></div>
                <span className="hud-text text-indigo-400">Stress Test Protocol V3</span>
              </div>
              <h2 className="text-7xl font-black text-white tracking-tighter mb-8 leading-[0.85] uppercase">
                Pick Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-700 tracking-[0.05em] font-mono opacity-80">NIGHTMARE</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-md">
                Trigger a high-stakes failure scenario and witness the system's expert reasoning engine in production-grade detail.
              </p>

              <button
                onClick={triggerChaos}
                disabled={isSimulating}
                className="mt-10 px-12 py-5 border-2 border-red-600 text-red-500 font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-[0_0_30px_rgba(239,68,68,0.2)] active:scale-95 flex items-center gap-4 group"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                INJECT CHAOS PROTOCOL
                <div className="hidden group-hover:block absolute -top-12 left-0 bg-red-600 text-white p-2 text-[8px] mono">WARNING: Destructive_Testing_Active</div>
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => runSimulation(s)}
                  disabled={isSimulating}
                  className={`group relative p-6 bg-[#0b0f1a]/80 border transition-all duration-500 text-left overflow-hidden
                    ${activeScenario?.id === s.id ? `border-${s.color}-500 shadow-[0_0_40px_rgba(239,68,68,0.1)]` : 'border-white/5 hover:border-white/20'}`}
                >
                  <div className="flex items-center justify-between relative z-10 mb-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 flex items-center justify-center bg-white/5 text-${s.color}-400 group-hover:bg-${s.color}-500/10 transition-colors`}>
                        {s.icon}
                      </div>
                      <div>
                        <h4 className="text-white font-black uppercase text-xs tracking-widest">{s.title}</h4>
                        <span className="text-slate-600 text-[9px] mono uppercase font-black tracking-widest">{s.region}</span>
                      </div>
                    </div>
                    <div className={`text-[10px] font-black mono text-${s.color}-500/80`}>{s.threatLevel}</div>
                  </div>

                  {/* Diagnostic Mini-Stats */}
                  <div className="flex items-center justify-between gap-10 opacity-40 group-hover:opacity-100 transition-opacity">
                    <div className="flex-grow flex flex-col gap-1">
                      <div className="flex justify-between text-[8px] mono text-slate-500 uppercase mb-1">
                        <span>Blast_Radius</span>
                        <span>{s.blastRadius}/10</span>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(10)].map((_, i) => (
                          <div key={i} className={`h-1 flex-grow ${i < s.blastRadius ? `bg-${s.color}-500/50` : 'bg-white/5'}`}></div>
                        ))}
                      </div>
                    </div>
                    <div className="shrink-0 flex flex-col items-end">
                      <span className="text-[8px] mono text-slate-600 uppercase mb-1">Risk_Prob</span>
                      <span className="text-[10px] font-black text-white">{s.probability}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reasoning HUD Console */}
          <div className="lg:w-[60%] w-full reveal-anim h-auto flex flex-col" style={{ animationDelay: '0.2s' }}>
            <div className="flex-grow relative group spotlight-card overflow-hidden">
              <div className="absolute inset-0 bg-[#020617] p-12 flex flex-col font-mono h-full border border-white/10 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">

                {/* HUD Header Decor */}
                <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5 relative shrink-0">
                  <div className="flex items-center gap-8">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-indigo-500"></div>
                      <div className="w-1 h-1 bg-indigo-500/50"></div>
                      <div className="w-1 h-1 bg-indigo-500/20"></div>
                    </div>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">System_Reasoning_Core_V4.2</span>
                  </div>
                  <div className="flex items-center gap-10">
                    <div className="text-right">
                      <div className="text-[8px] text-slate-700 font-black uppercase mb-1">Neural_Confidence</div>
                      <div className={`text-xs font-black transition-colors ${isSimulating ? 'text-indigo-400' : 'text-slate-500'}`}>{confidence.toFixed(1)}%</div>
                    </div>
                    <div className="w-[2px] h-8 bg-white/5"></div>
                    <div className="flex flex-col items-end">
                      <div className="text-[8px] text-slate-700 font-black uppercase mb-1">Vitals</div>
                      <div className="flex gap-0.5 h-3 items-end">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                          <div key={i} className={`w-0.5 bg-indigo-500/40 ${isSimulating ? 'animate-bounce' : 'h-1'}`} style={{ animationDelay: `${i * 0.1}s` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Visualizer Area */}
                <div className="flex-grow relative flex flex-col min-h-0 overflow-hidden">
                  {/* Scanline Overlay */}
                  <div className={`absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] ${isChaos ? 'animate-glitch' : ''}`}></div>

                  <div className="flex-grow flex flex-col items-center justify-center p-10">
                    {logs.length === 0 ? (
                      <div className="flex flex-col items-center gap-8 text-center animate-pulse">
                        <NeuralRadar active={false} />
                        <div className="flex flex-col gap-2">
                          <span className="text-[11px] font-black text-slate-700 tracking-[0.8em] uppercase">Ready_For_Override</span>
                          <span className="text-[9px] text-slate-800 font-bold uppercase tracking-widest">Awaiting Neural Sequence Trigger</span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full flex flex-col">
                        <div className="shrink-0 mb-10 flex justify-center">
                          <NeuralRadar active={true} />
                        </div>
                        <div className="flex-grow overflow-y-auto no-scrollbar space-y-4 pb-20">
                          {logs.map((log, i) => (
                            <div key={i} className={`flex gap-6 p-4 border border-white/5 transition-all duration-300 animate-slide-up
                                  ${log.includes('ISSUE') || log.includes('DANGER') ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                                log.includes('REMEDIATION') ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400 font-bold' :
                                  log.includes('RESOLVED') ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                    'bg-slate-900/50 text-slate-400'}`}>
                              <span className="text-[10px] text-slate-700 shrink-0 font-black">0x{i.toString(16).toUpperCase()}</span>
                              <div className="flex flex-col">
                                <span className="text-sm leading-tight tracking-tight">{log}</span>
                                <span className="text-[8px] text-slate-700 mt-1 uppercase font-black">Trace_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
                              </div>
                            </div>
                          ))}
                          <div ref={logEndRef}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Console System Tray */}
                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between shrink-0">
                  <div className="flex gap-12">
                    {[
                      { l: 'CPU_CORE', v: isSimulating ? '74.2%' : '14.1%' },
                      { l: 'LAT_EBPF', v: isSimulating ? '0.84ms' : '0.12ms' },
                      { l: 'AGENTS', v: 'ACTIVE/04' }
                    ].map(tray => (
                      <div key={tray.l} className="flex flex-col">
                        <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">{tray.l}</span>
                        <span className="text-[10px] font-bold text-slate-400">{tray.v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Encrypted_Link</span>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  </div>
                </div>

                {/* Finalized Statistics Overlay */}
                {activeScenario && !isSimulating && (
                  <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-[#020617] via-[#020617] to-transparent animate-reveal-result">
                    <div className="glass p-8 border-indigo-500/30 flex items-center justify-between shadow-2xl">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em] mb-2">Expert_Safety_Stop</span>
                        <h5 className="text-4xl font-black text-white tracking-tighter">
                          {activeScenario.id === 'BILL_SPIKE' ? '$14,240 PROTECTED' :
                            activeScenario.id === 'IDLE_WASTE' ? '$2.4K SAVED / MO' : 'STABILIZED < 30S'}
                        </h5>
                      </div>
                      <button
                        onClick={() => setActiveScenario(null)}
                        className="px-10 py-4 bg-white text-black font-black text-[11px] uppercase tracking-widest hover:bg-slate-200 transition-colors"
                      >
                        Eject Session
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes reveal-result {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .animate-glitch { animation: glitch 0.2s infinite; }
        .animate-slide-up { animation: slide-up 0.4s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .animate-reveal-result { animation: reveal-result 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
      `}</style>
    </section>
  );
};
