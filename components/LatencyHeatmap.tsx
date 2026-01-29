import React, { useEffect, useRef, useState } from 'react';

export const LatencyHeatmap: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [globalStats, setGlobalStats] = useState({ latency: 34.2, throughput: '22.4k' });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const regions = [
            { x: 0.15, y: 0.35, label: 'US-WEST', latency: 24 },
            { x: 0.25, y: 0.4, label: 'US-EAST', latency: 18 },
            { x: 0.45, y: 0.3, label: 'EU-WEST', latency: 42 },
            { x: 0.55, y: 0.35, label: 'EU-CENTRAL', latency: 31 },
            { x: 0.75, y: 0.5, label: 'ASIA-SOUTH', latency: 88 },
            { x: 0.85, y: 0.45, label: 'ASIA-PACIFIC', latency: 54 },
            { x: 0.5, y: 0.7, label: 'SA-EAST', latency: 72 },
        ];

        // Simulation Interval (previously powered by socket.io)
        const interval = setInterval(() => {
            const baseLatency = Math.floor(Math.random() * 20) + 20;
            regions.forEach(region => {
                region.latency = baseLatency + (Math.random() * 20 - 10);
            });
            setGlobalStats({
                latency: baseLatency,
                throughput: `${(20000 + Math.random() * 5000).toFixed(0)}`
            });
        }, 2000);


        const resize = () => {
            const container = canvas.parentElement;
            if (container) {
                canvas.width = container.offsetWidth;
                canvas.height = 500;
            }
        };

        let animationId: number;
        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw Grid
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.05)';
            ctx.lineWidth = 1;
            for (let i = 0; i < canvas.width; i += 40) {
                ctx.beginPath();
                ctx.moveTo(i, 0);
                ctx.lineTo(i, canvas.height);
                ctx.stroke();
            }
            for (let i = 0; i < canvas.height; i += 40) {
                ctx.beginPath();
                ctx.moveTo(0, i);
                ctx.lineTo(canvas.width, i);
                ctx.stroke();
            }

            // Draw Regions & Waves
            regions.forEach(region => {
                const x = region.x * canvas.width;
                const y = region.y * canvas.height;
                const time = Date.now() * 0.001;

                // Pulse Wave
                const pulse = (Math.sin(time * 2) + 1) / 2;
                const radius = 20 + pulse * 40;
                const alpha = 0.2 * (1 - pulse);

                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);

                let color = region.latency > 60 ? '239, 68, 68' : '99, 102, 241';
                gradient.addColorStop(0, `rgba(${color}, ${alpha})`);
                gradient.addColorStop(1, `rgba(${color}, 0)`);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Node
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = region.latency > 60 ? '#ef4444' : '#6366f1';
                ctx.fill();

                // Label
                ctx.fillStyle = 'rgba(255,255,255,0.4)';
                ctx.font = 'bold 9px JetBrains Mono';
                ctx.textAlign = 'center';
                ctx.fillText(`${region.label}: ${region.latency.toFixed(0)}ms`, x, y + 20);
            });

            // Draw Connections (Simulated Traffic)
            ctx.beginPath();
            ctx.setLineDash([2, 10]);
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
            regions.forEach((r, i) => {
                if (i < regions.length - 1) {
                    ctx.moveTo(r.x * canvas.width, r.y * canvas.height);
                    ctx.lineTo(regions[i + 1].x * canvas.width, regions[i + 1].y * canvas.height);
                }
            });
            ctx.stroke();
            ctx.setLineDash([]);

            animationId = requestAnimationFrame(render);
        };

        window.addEventListener('resize', resize);
        resize();
        render();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
            clearInterval(interval);
        };

    }, []);

    return (
        <section className="py-40 bg-[#020617] border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-20">
                    <span className="hud-text text-indigo-500 mb-6 block uppercase tracking-[0.5em]">Global Latency Heatmap</span>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none">
                        TRAFFIC <br />
                        <span className="italic text-slate-700">DYNAMICS.</span>
                    </h2>
                    <p className="text-slate-500 text-lg font-medium max-w-2xl leading-relaxed">
                        Real-time telemetry from edge locations worldwide. Identify regional bottlenecks and expert-route traffic with millisecond precision.
                    </p>
                </div>

                <div className="relative glass border-white/5 p-4 overflow-hidden h-[500px]">
                    <canvas ref={canvasRef} className="w-full h-full" />

                    {/* HUD Overlay Stats */}
                    <div className="absolute bottom-10 left-10 flex gap-8">
                        <div className="glass p-4 border-white/5">
                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">GLOBAL_AVG_MS</div>
                            <div className="text-xl font-black text-white">{globalStats.latency.toFixed(1)}</div>
                        </div>
                        <div className="glass p-4 border-white/5">
                            <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">TRAFFIC_THROUGHPUT</div>
                            <div className="text-xl font-black text-emerald-400">{globalStats.throughput} req/s</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
