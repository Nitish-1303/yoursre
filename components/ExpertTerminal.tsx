
import React, { useState, useEffect, useRef } from 'react';

const SRE_COMMANDS = [
    { cmd: 'kubectl get pods -A', output: '[EXEC] Querying all namespaces... Found 42 pods. Status: Healthy.' },
    { cmd: 'terraform plan', output: '[EXEC] Refreshing state... 0 to add, 0 to change, 0 to destroy.' },
    { cmd: 'drain node-us-east-1a-04', output: '[EXEC] Evicting pods... Node drained. Traffic shifted to us-east-1b.' },
    { cmd: 'top clusters', output: '[EXEC] Cluster-A: 42% CPU | Cluster-B: 38% CPU | Latency: 44ms' },
    { cmd: 'logs --tail 100 ingress', output: '[EXEC] 200 GET /api/v1/health | 200 POST /api/v1/auth | 200 GET /' },
];

export const ExpertTerminal: React.FC = () => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>(['[SYSTEM] Session initialized. Expert credentials verified.', '[SYSTEM] Type help to see available commands.']);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const currentCmd = input.trim().toLowerCase();
        const newHistory = [...history, `> ${input}`];
        setInput('');

        if (currentCmd === 'help') {
            newHistory.push('Available: status, scale, drain, audit, heal, clear, flush');
            setHistory(newHistory);
        } else if (currentCmd === 'clear') {
            setHistory(['[SYSTEM] Terminal buffer cleared.']);
        } else if (currentCmd === 'status') {
            newHistory.push('[SYSTEM] Fetching global fleet health...');
            setHistory(newHistory);
            setTimeout(() => {
                setHistory(prev => [...prev, '[HEALTH] All clusters optimal. 0.00% anomaly detection.']);
            }, 600);
        } else if (currentCmd === 'audit') {
            newHistory.push('[SYSTEM] Initializing reliability audit...');
            setHistory(newHistory);
            setTimeout(() => {
                setHistory(prev => [...prev, '[AUDIT] Findings: 2 orphan snapshots, 1 idle NAT gateway. Savable: $420/mo.']);
            }, 1000);
        } else if (currentCmd === 'heal') {
            newHistory.push('[SYSTEM] Scanning for broken dependency links...');
            setHistory(newHistory);
            setTimeout(() => {
                setHistory(prev => [...prev, '[HEAL] No drift detected. System state matches git source of truth.']);
            }, 800);
        } else if (currentCmd === 'scale' || currentCmd === 'drain' || currentCmd === 'flush') {
            newHistory.push(`[SYSTEM] Initiating Expert Override: ${currentCmd.toUpperCase()}...`);
            setHistory(newHistory);

            // Simulate Expert Logic Engine processing
            setTimeout(() => {
                setHistory(prev => [...prev, `[SUCCESS] ${currentCmd.toUpperCase()} operation accepted. Systems stabilizing.`]);
            }, 800);

        } else {
            const found = SRE_COMMANDS.find(c => c.cmd.includes(currentCmd));
            if (found) {
                newHistory.push(found.output);
            } else {
                newHistory.push(`[ERROR] Command "${currentCmd}" not recognized by Expert System.`);
            }
            setHistory(newHistory);
        }
    };

    return (
        <section id="expert-terminal" className="py-40 bg-[#020617] relative">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="lg:w-1/3">
                        <span className="hud-text text-indigo-500 mb-6 block uppercase tracking-[0.5em]">Command & Control</span>
                        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-tight">
                            EXPERT <br />
                            <span className="italic text-slate-700">OVERRIDES.</span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium leading-relaxed">
                            Take direct control of the orchestration layer. Our terminal interface provides low-latency access to the raw logic of your infrastructure.
                        </p>
                    </div>

                    <div className="lg:w-2/3 w-full bg-[#0b0f1a] border border-white/10 p-2 relative shadow-2xl overflow-hidden group">
                        {/* Terminal Header */}
                        <div className="bg-[#1a1f2e] px-4 py-2 flex items-center justify-between border-b border-white/5">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                <div className="w-2 h-2 rounded-full bg-amber-500/50"></div>
                                <div className="w-2 h-2 rounded-full bg-emerald-500/50"></div>
                            </div>
                            <span className="text-[10px] font-black text-slate-600 mono uppercase tracking-widest">SRE_SESSION_ID: 0x884_EXPERT</span>
                        </div>

                        {/* Terminal Content */}
                        <div
                            ref={scrollRef}
                            className="h-[400px] overflow-y-auto p-6 font-mono text-sm space-y-2 no-scrollbar bg-black/40"
                        >
                            {history.map((line, i) => (
                                <div key={i} className={`${line.startsWith('>') ? 'text-white' :
                                    line.startsWith('[ERROR]') ? 'text-red-400' :
                                        line.startsWith('[SYSTEM]') ? 'text-indigo-400' : 'text-slate-400'}`}>
                                    {line}
                                </div>
                            ))}

                            <form onSubmit={handleCommand} className="flex gap-2 text-white mt-4">
                                <span className="text-indigo-500 font-bold">$</span>
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="bg-transparent border-none outline-none flex-grow caret-indigo-500"
                                    autoFocus
                                    placeholder="Enter expert command..."
                                />
                            </form>
                        </div>

                        {/* Terminal Footer Decor */}
                        <div className="absolute bottom-4 right-10 opacity-10 pointer-events-none">
                            <svg className="w-32 h-32 text-indigo-500" viewBox="0 0 200 200" fill="currentColor">
                                <path d="M100 0L120 80L200 100L120 120L100 200L80 120L0 100L80 80Z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
