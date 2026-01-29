import React from 'react';
import { motion } from 'framer-motion';

export const DeploymentVisualizer: React.FC = () => {
    return (
        <section className="py-40 bg-[#020617] border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    <div className="reveal-anim">
                        <span className="hud-text text-[var(--primary)] mb-6 block">Pre_Deployment_Guardian</span>
                        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-tight">
                            SHIFT LEFT <br />
                            <span className="italic text-slate-700">OR FAIL LATE.</span>
                        </h2>
                        <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-lg mb-12">
                            YourSRE doesn't just watch production. It injects expert reliability checks directly into your CI/CD pipeline, catching outages before they are deployed.
                        </p>

                        <div className="space-y-6">
                            {[
                                'Automated Canary Analysis',
                                'Resource Leak Detection',
                                'Dependency Vulnerability Scan',
                                'Expert Load Pattern Simulation'
                            ].map((check, i) => (
                                <div key={i} className="flex items-center gap-4 glass p-4 border-white/5 group hover:border-[var(--primary)]/30 transition-all">
                                    <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-white">
                                        {i + 1}
                                    </div>
                                    <span className="mono text-xs font-bold text-slate-400 group-hover:text-white transition-colors">{check}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-[500px] flex items-center justify-center">
                        {/* Visualizer Animation */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-px bg-white/5"></div>
                        </div>

                        <div className="flex items-center gap-20 relative z-10 w-full justify-center">
                            {/* Code Block */}
                            <motion.div
                                animate={{ x: [0, 200, 400], opacity: [0, 1, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 w-32 h-40 glass border-[var(--primary)]/50 p-4 flex flex-col gap-2"
                            >
                                <div className="w-full h-2 bg-white/10"></div>
                                <div className="w-3/4 h-2 bg-white/10"></div>
                                <div className="w-full h-2 bg-white/10"></div>
                                <div className="w-1/2 h-2 bg-[var(--primary)]"></div>
                                <div className="mt-auto flex justify-between">
                                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                    <div className="w-2 h-px bg-white/20"></div>
                                </div>
                            </motion.div>

                            {/* Scanline */}
                            <motion.div
                                animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="w-px h-64 bg-gradient-to-b from-transparent via-[var(--primary)] to-transparent shadow-[0_0_20px_var(--primary)]"
                            />

                            <div className="flex flex-col items-center gap-4">
                                <div className="w-20 h-20 bg-[var(--primary)]/10 border border-[var(--primary)]/30 rounded-full flex items-center justify-center">
                                    <svg className="w-8 h-8 text-[var(--primary)] animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <span className="mono text-[10px] text-white tracking-[0.2em] font-black">EXPERT_SCAN</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
