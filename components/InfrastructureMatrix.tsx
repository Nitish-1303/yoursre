import React, { useState, useEffect } from 'react';

interface MatrixNode {
    id: number;
    status: 'active' | 'warning' | 'critical' | 'idle';
    load: number;
    label: string;
}

export const InfrastructureMatrix: React.FC = () => {
    const [nodes, setNodes] = useState<MatrixNode[]>([]);
    const [hoveredNode, setHoveredNode] = useState<MatrixNode | null>(null);

    useEffect(() => {
        // Initialize nodes
        const initialNodes: MatrixNode[] = Array.from({ length: 144 }, (_, i) => ({
            id: i,
            status: 'active',
            load: 20 + Math.floor(Math.random() * 10),
            label: `NODE-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
        }));
        setNodes(initialNodes);

        // Simulation Interval (previously powered by socket.io)
        const interval = setInterval(() => {
            setNodes(prev => prev.map(node => {
                const isDegraded = Math.random() > 0.95;
                const newLoad = Math.floor(Math.random() * 40) + 20;
                return {
                    ...node,
                    load: newLoad,
                    status: isDegraded ? 'warning' : 'active'
                };
            }));
        }, 2000);

        return () => {
            clearInterval(interval);
        };
    }, []);


    return (
        <section className="py-40 bg-[#020617] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="mb-20 text-center">
                    <span className="hud-text text-indigo-500 mb-6 block uppercase tracking-[0.5em]">Real-Time Infrastructure Matrix</span>
                    <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
                        VISUALIZE <br />
                        <span className="italic text-slate-700">THE FLEET.</span>
                    </h2>
                    <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                        A granular view of every orchestration node across your global clusters.
                        Engineered for precision monitoring and proactive maintenance.
                    </p>
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 max-w-4xl mx-auto glass p-8 border-white/5 relative group">
                    {/* Scanning Line */}
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent h-1/4 w-full top-0 left-0 pointer-events-none animate-scan"></div>

                    {nodes.map(node => (
                        <div
                            key={node.id}
                            onMouseEnter={() => setHoveredNode(node)}
                            onMouseLeave={() => setHoveredNode(null)}
                            className={`aspect-square w-full transition-all duration-700 cursor-crosshair border border-white/5
                ${node.status === 'active' ? 'bg-indigo-500/10 hover:bg-indigo-500/30' :
                                    node.status === 'warning' ? 'bg-amber-500/20 hover:bg-amber-500/40 animate-pulse' :
                                        'bg-red-500/20 hover:bg-red-500/40 animate-ping-slow'}`}
                        >
                            <div className={`w-full h-full opacity-40 hover:opacity-100 transition-opacity flex items-center justify-center`}>
                                <div className={`w-1 h-1 rounded-full ${node.status === 'active' ? 'bg-indigo-400' :
                                    node.status === 'warning' ? 'bg-amber-400' : 'bg-red-400'
                                    }`}></div>
                            </div>
                        </div>
                    ))}

                    {/* Tooltip HUD */}
                    {hoveredNode && (
                        <div className="absolute top-0 right-[-250px] hidden xl:block w-56 glass p-6 border-indigo-500/30 animate-reveal-result z-50">
                            <div className="flex flex-col gap-4">
                                <div>
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">NODE_DESCRIPTOR</div>
                                    <div className="text-xs font-black text-white">{hoveredNode.label}</div>
                                </div>
                                <div>
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">REALTIME_LOAD</div>
                                    <div className="text-lg font-black text-indigo-400">{hoveredNode.load}%</div>
                                </div>
                                <div className="h-1 bg-white/5 w-full">
                                    <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${hoveredNode.load}%` }}></div>
                                </div>
                                <div>
                                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">HEALTH_STATUS</div>
                                    <div className={`text-[10px] font-black uppercase ${hoveredNode.status === 'active' ? 'text-emerald-400' :
                                        hoveredNode.status === 'warning' ? 'text-amber-400' : 'text-red-400'
                                        }`}>{hoveredNode.status}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-20 flex justify-center gap-12 flex-wrap">
                    {[
                        { label: 'Active_Nodes', val: '138', color: 'bg-indigo-500' },
                        { label: 'DPI_Inspection', val: 'LIVE', color: 'bg-emerald-500' },
                        { label: 'Cluster_State', val: 'NOMINAL', color: 'bg-indigo-500' }
                    ].map(stat => (
                        <div key={stat.label} className="flex items-center gap-4 py-3 px-6 glass border-white/5">
                            <div className={`w-1 h-1 rounded-full ${stat.color} dot-pulse`}></div>
                            <div className="flex flex-col">
                                <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">{stat.label}</span>
                                <span className="text-[10px] font-black text-white">{stat.val}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes scan {
          from { top: -20%; }
          to { top: 120%; }
        }
        .animate-scan { animation: scan 4s linear infinite; }
        @keyframes ping-slow {
          0% { opacity: 0.2; }
          50% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        .animate-ping-slow { animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
      `}</style>
        </section>
    );
};
