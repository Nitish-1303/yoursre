import React from 'react';
import { motion } from 'framer-motion';

export const DriftDetector: React.FC = () => {
    return (
        <section className="py-40 bg-[#020617] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <span className="hud-text text-[var(--primary)] mb-6 block">State_Synchronization_Unit</span>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-tight">
                        STOP INFRASTRUCTURE <br />
                        <span className="italic text-slate-700">DRIFT.</span>
                    </h2>
                    <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-2xl mx-auto">
                        Configurations decay over time. YourSRE constantly monitors your live infra against your Terraform state, snapping resources back into alignment automatically.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-center gap-20">
                    {/* Live Infrastructure (Decaying) */}
                    <div className="relative group">
                        <div className="glass p-10 border-red-500/20 w-80 h-80 flex flex-col items-center justify-center gap-6">
                            <motion.div
                                animate={{
                                    skew: [0, 5, -5, 0],
                                    opacity: [0.8, 1, 0.8]
                                }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                className="w-20 h-20 bg-red-500/10 border border-red-500/40 rounded-lg"
                            />
                            <span className="mono text-[10px] font-black text-red-500 tracking-widest uppercase animate-pulse">LIVE_STATE: DRIFTING</span>
                        </div>
                    </div>

                    {/* Sync Logic */}
                    <div className="flex flex-col items-center gap-8">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="w-16 h-16 border-2 border-[var(--primary)] border-t-transparent rounded-full flex items-center justify-center"
                        >
                            <div className="w-8 h-8 rounded-full bg-[var(--primary)]/20 animate-pulse"></div>
                        </motion.div>
                        <div className="h-20 w-px bg-gradient-to-b from-transparent via-[var(--primary)] to-transparent"></div>
                    </div>

                    {/* Target State (Locked) */}
                    <div className="relative group">
                        <div className="glass p-10 border-emerald-500/20 w-80 h-80 flex flex-col items-center justify-center gap-6">
                            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/40 rounded-lg shadow-[0_0_30px_rgba(16,185,129,0.1)]" />
                            <span className="mono text-[10px] font-black text-emerald-500 tracking-widest uppercase">EXPECTED_STATE: LOCKED</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
