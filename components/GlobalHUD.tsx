import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const GlobalHUD: React.FC = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const [uptime, setUptime] = useState('99.9984');
    const [activeNodes, setActiveNodes] = useState(124);

    useEffect(() => {
        const interval = setInterval(() => {
            setUptime((99.9980 + Math.random() * 0.0019).toFixed(4));
            setActiveNodes(120 + Math.floor(Math.random() * 10));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
            {/* Top Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-[var(--primary)] origin-left z-[70] shadow-[0_0_10px_var(--primary)]"
                style={{ scaleX }}
            />

            {/* Left Sidebar HUD */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-12 items-start opacity-40 hover:opacity-100 transition-opacity duration-500 group pointer-events-auto">
                <div className="flex flex-col gap-2">
                    <div className="w-1 h-1 bg-white"></div>
                    <div className="w-1 h-12 bg-white/20 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-x-0 top-0 bg-[var(--primary)] w-full"
                            animate={{ height: ['0%', '100%', '0%'] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                    <div className="w-1 h-1 bg-white"></div>
                </div>

                <div className="space-y-6">
                    <div className="flex flex-col">
                        <span className="hud-text text-[7px] mb-1">Status</span>
                        <span className="text-[10px] font-black text-white tracking-widest animate-pulse">STABLE</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="hud-text text-[7px] mb-1">Active Nodes</span>
                        <span className="text-[10px] font-black text-white tracking-widest">{activeNodes}</span>
                    </div>
                </div>
            </div>

            {/* Right Sidebar HUD */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-12 items-end opacity-40 hover:opacity-100 transition-opacity duration-500 group pointer-events-auto text-right">
                <div className="space-y-6">
                    <div className="flex flex-col">
                        <span className="hud-text text-[7px] mb-1">Global Uptime</span>
                        <span className="text-[10px] font-black text-white tracking-widest">{uptime}%</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="hud-text text-[7px] mb-1">Stability</span>
                        <span className="text-[10px] font-black text-emerald-500 tracking-widest">NORMAL</span>
                    </div>
                </div>

                <div className="flex flex-col gap-2 items-end">
                    <div className="w-1 h-1 bg-white"></div>
                    <div className="w-1 h-12 bg-white/20 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-x-0 bottom-0 bg-[var(--primary)] w-full"
                            animate={{ height: ['100%', '0%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                    <div className="w-1 h-1 bg-white"></div>
                </div>
            </div>

            {/* Bottom Layout HUD Clips */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end opacity-20">
                <div className="flex gap-4 items-center">
                    <div className="w-8 h-px bg-white/20"></div>
                    <span className="hud-text text-[6px]">Operational Insights</span>
                </div>
                <div className="flex gap-4 items-center">
                    <span className="hud-text text-[6px]">Cloud Reliability Monitoring</span>
                    <div className="w-8 h-px bg-white/20"></div>
                </div>
            </div>
        </div>
    );
};
