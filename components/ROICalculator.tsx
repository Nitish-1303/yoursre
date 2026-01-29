import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const ROICalculator: React.FC = () => {
    const [traffic, setTraffic] = useState(100000);
    const [conversion, setConversion] = useState(2.5);
    const [avgOrder, setAvgOrder] = useState(50);
    const [outageTime, setOutageTime] = useState(60);

    const revenueAtRisk = (traffic / 1440) * (conversion / 100) * avgOrder * outageTime;
    const yoursreSavings = revenueAtRisk * 0.95; // Assuming 95% reduction in MTTR/Outage impact

    return (
        <section className="py-24 bg-[#020617] relative overflow-hidden border-b border-white/5">
            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto glass p-12 border-white/10">
                    <div className="mb-12">
                        <span className="hud-text text-[var(--primary)] mb-4 block">Reliability_ROI_Engine</span>
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
                            DOWNTIME IS <span className="italic text-slate-500">EXPENSIVE.</span>
                        </h2>
                        <p className="text-slate-400 font-medium">
                            Calculate the real-world impact of a single outage and see how YourSRE protects your runway.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16">
                        <div className="space-y-10">
                            {/* Traffic Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="hud-text text-[8px]">DAILY_TRAFFIC</span>
                                    <span className="mono text-white text-sm font-bold">{traffic.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range" min="1000" max="1000000" step="1000"
                                    value={traffic} onChange={(e) => setTraffic(Number(e.target.value))}
                                    className="w-full accent-[var(--primary)]"
                                />
                            </div>

                            {/* Order Value Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="hud-text text-[8px]">AVG_ORDER_VALUE</span>
                                    <span className="mono text-white text-sm font-bold">${avgOrder}</span>
                                </div>
                                <input
                                    type="range" min="10" max="1000" step="10"
                                    value={avgOrder} onChange={(e) => setAvgOrder(Number(e.target.value))}
                                    className="w-full accent-[var(--primary)]"
                                />
                            </div>

                            {/* Outage Duration Slider */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <span className="hud-text text-[8px]">OUTAGE_DURATION_MINS</span>
                                    <span className="mono text-white text-sm font-bold">{outageTime}m</span>
                                </div>
                                <input
                                    type="range" min="5" max="480" step="5"
                                    value={outageTime} onChange={(e) => setOutageTime(Number(e.target.value))}
                                    className="w-full accent-[var(--primary)]"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col justify-center bg-white/5 p-8 border border-white/10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                                <svg className="w-24 h-24 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>

                            <div className="mb-8">
                                <span className="hud-text text-[8px] mb-2 block">REVENUE_AT_RISK</span>
                                <motion.div
                                    key={revenueAtRisk}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-4xl font-black text-red-500 tracking-tighter"
                                >
                                    ${Math.round(revenueAtRisk).toLocaleString()}
                                </motion.div>
                            </div>

                            <div className="mb-8">
                                <span className="hud-text text-[8px] mb-2 block">YOURSRE_SAVINGS_EST</span>
                                <motion.div
                                    key={yoursreSavings}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-6xl font-black text-emerald-500 tracking-tighter"
                                >
                                    ${Math.round(yoursreSavings).toLocaleString()}
                                </motion.div>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                    <span className="mono text-[10px] text-white/60 uppercase tracking-widest font-black">Expert Remediation Active</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
