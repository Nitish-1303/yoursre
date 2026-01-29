
import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  status: 'healthy' | 'anomaly' | 'healing';
  id: number;
}

const SERVICES = ['Authentication', 'Checkout', 'Primary Database', 'Cache Cluster', 'API Gateway', 'Payment Service', 'Processing Node A', 'Processing Node B'];

export const IntelligenceGraph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<Node[]>([]);
  const mouse = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 700;
      initNodes();
    };

    const initNodes = () => {
      nodes.current = SERVICES.map((label, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        label,
        status: 'healthy',
        id: i
      }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    // Simulate Anomaly
    const triggerAnomaly = () => {
      const target = nodes.current[Math.floor(Math.random() * nodes.current.length)];
      target.status = 'anomaly';
      setTimeout(() => {
        target.status = 'healing';
        setTimeout(() => {
          target.status = 'healthy';
        }, 2000);
      }, 3000);
    };

    const anomalyInterval = setInterval(triggerAnomaly, 6000);

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update Physics
      nodes.current.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        // Mouse attraction/repulsion
        const dx = mouse.current.x - node.x;
        const dy = mouse.current.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 300) {
          node.vx += dx * 0.0001;
          node.vy += dy * 0.0001;
        }

        // Boundary check
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Damping
        node.vx *= 0.99;
        node.vy *= 0.99;
      });

      // Draw Connections
      nodes.current.forEach((node, i) => {
        nodes.current.slice(i + 1).forEach(other => {
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 400) {
            const alpha = 1 - dist / 400;
            let strokeStyle = `rgba(99, 102, 241, ${alpha * 0.2})`;

            if (node.status === 'anomaly' || other.status === 'anomaly') {
              strokeStyle = `rgba(239, 68, 68, ${alpha * 0.6})`;
              ctx.setLineDash([5, 5]);
            } else if (node.status === 'healing' || other.status === 'healing') {
              strokeStyle = `rgba(16, 185, 129, ${alpha * 0.8})`;
              ctx.setLineDash([]);
            } else {
              ctx.setLineDash([]);
            }

            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Draw Nodes
      nodes.current.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);

        let color = '#6366f1';
        if (node.status === 'anomaly') color = '#ef4444';
        if (node.status === 'healing') color = '#10b981';

        ctx.fillStyle = color;
        ctx.fill();

        // Glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;

        // Label
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = 'bold 10px JetBrains Mono';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + 20);
        ctx.shadowBlur = 0;

        // Pulse ring if anomaly
        if (node.status !== 'healthy') {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 10 + Math.sin(Date.now() * 0.01) * 5, 0, Math.PI * 2);
          ctx.strokeStyle = color;
          ctx.stroke();
        }
      });

      animationId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      clearInterval(anomalyInterval);
    };
  }, []);

  return (
    <section className="py-40 bg-[#020617] relative overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 relative z-10 pointer-events-none">
        <div className="max-w-4xl">
          <span className="text-[12px] font-black text-indigo-500 uppercase tracking-widest mb-6 block">Autonomous Reasoning</span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 leading-none">
            THE LOGIC <br />
            <span className="italic text-slate-600">BEHIND THE SCENES.</span>
          </h2>
          <p className="text-slate-500 text-xl font-medium max-w-2xl leading-relaxed">
            Watch how YourSRE identifies and resolves issues across your infrastructure in real-time.
            Our engine builds a mental model of your system to prevent cascading failures.
          </p>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 opacity-60"
      />

      <div className="absolute bottom-10 right-10 flex flex-col gap-4">
        {[
          { color: 'bg-indigo-500', label: 'Healthy Service' },
          { color: 'bg-red-500', label: 'Risk Identified' },
          { color: 'bg-emerald-500', label: 'Auto-remediated' }
        ].map(item => (
          <div key={item.label} className="flex items-center gap-3 glass px-4 py-2 border border-white/5 rounded-full">
            <div className={`w-2 h-2 rounded-full ${item.color} shadow-[0_0_8px_currentColor]`}></div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
