
import React from 'react';

const TRACTION_METRICS = [
    { label: 'Platform GTV Protected', val: '$4.2B+', sub: 'Processed Volume Coverage' },
    { label: 'Uptime Reliability', val: '99.999%', sub: 'Zero-Critical Downtime' },
    { label: 'MTTR Velocity', val: ' < 4m', sub: 'Average Recovery Time' },
    { label: 'Active Clusters', val: '12,400+', sub: 'Global Scale Readiness' }
];

export const YCTraction: React.FC = () => {
    return (
        <section className="py-40 bg-[#020617] relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div>
                        <span className="hud-text text-indigo-500 mb-6 block uppercase tracking-[0.5em]">Traction & Scalability</span>
                        <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-10 leading-none">
                            VALIDATED BY <br />
                            <span className="italic text-slate-700">THE BEST.</span>
                        </h2>
                        <p className="text-slate-400 text-xl font-medium leading-relaxed mb-12">
                            YourSRE isn't just a tool; it's the operational standard for the next generation of venture-backed giants.
                            We've secured the most critical infrastructure in the YC and Sequoia ecosystems.
                        </p>

                        <div className="flex flex-wrap gap-10">
                            {['SEQUOIA', 'a16z', 'Y Combinator', 'KLEINER PERKINS'].map(v => (
                                <span key={v} className="text-xl font-black text-slate-800 tracking-tighter hover:text-white/20 transition-colors">{v}</span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5">
                        {TRACTION_METRICS.map((m, i) => (
                            <div key={i} className="bg-[#020617] p-10 group hover:bg-slate-900/40 transition-all">
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-4 group-hover:text-indigo-500 transition-colors">{m.label}</span>
                                <div className="text-4xl font-black text-white mb-2 tracking-tighter">{m.val}</div>
                                <span className="text-[10px] text-slate-500 font-bold uppercase">{m.sub}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-32 pt-20 border-t border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="flex gap-16 items-center">
                            <span className="hud-text">Network Distribution</span>
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-[#020617] bg-slate-800 flex items-center justify-center overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?u=user${i}`} alt="User" className="w-full h-full object-cover grayscale opacity-40" />
                                    </div>
                                ))}
                            </div>
                            <span className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Joined by 200+ Senior Infrastructure Leads</span>
                        </div>
                        <a href="#demo" className="text-indigo-400 text-sm font-black uppercase tracking-widest hover:text-white transition-colors flex items-center gap-3">
                            View Expert Performance Audit
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
