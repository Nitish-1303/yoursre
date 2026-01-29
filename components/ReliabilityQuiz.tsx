import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QUESTIONS = [
    { q: "How often do you deploy to production?", options: ["Multiple times a day", "Daily", "Weekly", "Rarely"] },
    { q: "What is your primary monitoring strategy?", options: ["AIOps & Observability", "Standard Dashboards", "Logs Only", "Customer Reports our downtime"] },
    { q: "How do you handle infrastructure changes?", options: ["GitOps & Terraform", "Semi-automated scripts", "Manual console changes", "Don't know"] },
];

export const ReliabilityQuiz: React.FC = () => {
    const [step, setStep] = useState(-1); // -1: Intro, 0-2: Questions, 3: Result
    const [answers, setAnswers] = useState<number[]>([]);

    const handleAnswer = (index: number) => {
        const newAnswers = [...answers, index];
        setAnswers(newAnswers);
        setStep(step + 1);
    };

    const getScore = () => {
        const sum = answers.reduce((a, b) => a + b, 0);
        if (sum < 3) return { grade: 'ELITE', color: 'text-emerald-500', note: 'Your foundation is strong. YourSRE can optimize your costs by 40%.' };
        if (sum < 6) return { grade: 'ADAPTIVE', color: 'text-indigo-500', note: 'You have reliability gaps. Our Expert Protocol will protect your runway.' };
        return { grade: 'AT_RISK', color: 'text-red-500', note: 'CRITICAL: High failure probability detected. Deploy YourSRE immediately.' };
    };

    return (
        <section className="py-40 bg-[#020617] border-t border-white/5 relative bg-[radial-gradient(circle_at_center,var(--spotlight-color),transparent)]">
            <div className="container mx-auto px-6 max-w-2xl text-center">
                <AnimatePresence mode="wait">
                    {step === -1 && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                        >
                            <span className="hud-text text-[var(--primary)] mb-6 block">Expert_Diagnostic_v1</span>
                            <h2 className="text-5xl font-black text-white tracking-tighter mb-8 uppercase">
                                What's Your <br />
                                <span className="italic text-slate-700 text-6xl">Reliability Score?</span>
                            </h2>
                            <p className="text-slate-500 mb-12 text-lg">Take the 30-second diagnostic to identify hidden failure modes in your stack.</p>
                            <button
                                onClick={() => setStep(0)}
                                className="px-12 py-5 bg-[var(--primary)] text-white font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_30px_var(--primary)]"
                            >
                                Start Assessment
                            </button>
                        </motion.div>
                    )}

                    {step >= 0 && step < QUESTIONS.length && (
                        <motion.div
                            key={`q-${step}`}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="text-left"
                        >
                            <span className="hud-text mb-4 block">Question_0{step + 1}_of_03</span>
                            <h3 className="text-3xl font-black text-white tracking-tight mb-10">{QUESTIONS[step].q}</h3>
                            <div className="space-y-4">
                                {QUESTIONS[step].options.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleAnswer(i)}
                                        className="w-full text-left p-6 glass border-white/5 hover:border-[var(--primary)]/50 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center">
                                                <div className="w-2 h-2 rounded-full bg-[var(--primary)] scale-0 group-hover:scale-100 transition-transform"></div>
                                            </div>
                                            <span className="text-slate-300 font-bold tracking-tight">{opt}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {step === QUESTIONS.length && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass p-12 border-[var(--primary)]/30"
                        >
                            <span className="hud-text mb-6 block">Diagnostic_Complete</span>
                            <h4 className="text-2xl font-black text-white mb-2">SCORE_REPORT:</h4>
                            <div className={`text-7xl font-black tracking-tighter mb-8 ${getScore().color}`}>{getScore().grade}</div>
                            <p className="text-slate-400 text-lg mb-12">{getScore().note}</p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <a href="#contact" className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm">Deploy Expert Override</a>
                                <button onClick={() => { setStep(-1); setAnswers([]); }} className="text-slate-600 font-black uppercase tracking-widest text-xs hover:text-white transition-colors">Retake Diagnostic</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};
