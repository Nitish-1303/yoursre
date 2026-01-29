import React from 'react';
import { motion } from 'framer-motion';

const EVENTS = [
    { time: '02:42 AM', label: 'ANOMALY_DETECTED', desc: 'Predictive scan identified cache exhaustion risk in Redis Cluster 04.', color: 'text-red-500' },
    { time: '02:43 AM', label: 'EXPERT_EVALUATION', desc: 'Neural engine correlated surge with PR #112 metadata. Low-confidence revert suggested.', color: 'text-amber-500' },
    { time: '02:45 AM', label: 'AUTO_REMEDIATION', desc: 'Vertical scaling triggered. Memory limit increased. Traffic throttled.', color: 'text-indigo-500' },
    { time: '02:50 AM', label: 'SYSTEM_STABILIZED', desc: 'Latency returned to baseline (12ms). Expert loop closed.', color: 'text-emerald-500' },
];

export const ExpertTimeline: React.FC = () => {
    return (
        <section className="py-40 bg-[#020617] relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-24">
                    <span className="hud-text text-[var(--primary)] mb-6 block">Operational_Continuity_Log</span>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.85]">
                        A Day in the <br />
                        <span className="italic text-slate-700">Expert Loop.</span>
                    </h2>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/5"></div>

                    <div className="space-y-32">
                        {EVENTS.map((event, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className={`flex items-center gap-12 w-full ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                            >
                                <div className={`w-1/2 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                    <span className={`mono text-xs font-black ${event.color} tracking-widest mb-2 block`}>{event.label}</span>
                                    <p className="text-slate-400 text-lg leading-relaxed">{event.desc}</p>
                                </div>

                                <div className="relative z-10 w-12 h-12 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-[#020617] border border-white/10 rounded-full"></div>
                                    <div className={`w-2 h-2 rounded-full ${event.color.replace('text', 'bg')} shadow-[0_0_15px_currentColor]`}></div>
                                </div>

                                <div className={`w-1/2 ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                    <span className="text-4xl font-black text-white/20 tracking-tighter">{event.time}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
