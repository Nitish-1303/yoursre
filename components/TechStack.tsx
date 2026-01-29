
import React, { useEffect, useRef, useState } from 'react';

const STACK = [
  {
    id: 'app',
    label: '05 • CONTROL PLANE',
    name: 'Slack & Orchestration',
    tech: 'Expert Bot • GitHub Actions • Incident Memory',
    desc: 'The interface where human intuition meets system execution.',
    parallaxSpeed: -100,
    frequency: 440, // A4
  },
  {
    id: 'intel',
    label: '04 • REASONING',
    name: 'Expert Anomaly Engine',
    tech: 'Pattern Recognition • Predictive Forecasting',
    desc: 'Advanced reasoning models that resolve complex failure chains.',
    parallaxSpeed: -60,
    frequency: 392, // G4
  },
  {
    id: 'data',
    label: '03 • TELEMETRY',
    name: 'High-Density Pipeline',
    tech: 'Prometheus • Vector • Clickhouse • eBPF',
    desc: 'Zero-latency ingestion of system and business metrics.',
    parallaxSpeed: -20,
    frequency: 329, // E4
  },
  {
    id: 'gpu',
    label: '02 • GPU ACCELERATION',
    name: 'Specialized Compute',
    tech: 'CUDA • cuDNN • NVIDIA Triton • HBM3 • NVLink',
    desc: 'High-performance inference kernels optimized for real-time reliability reasoning at the edge, utilizing A100/H100 clusters.',
    parallaxSpeed: 30,
    accentColor: 'text-emerald-400',
    glowColor: 'bg-emerald-500',
    isGPU: true,
    frequency: 261, // C4
  },
  {
    id: 'cloud',
    label: '01 • INFRASTRUCTURE',
    name: 'Unified Cloud Layer',
    tech: 'AWS • GCP • Azure • Kubernetes',
    desc: 'Isolated, regional control nodes with read-only defaults.',
    parallaxSpeed: 80,
    frequency: 164, // E3
  },
];

export const TechStack: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Audio State
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);
  const masterGain = useRef<GainNode | null>(null);
  const oscillator = useRef<OscillatorNode | null>(null);
  const filter = useRef<BiquadFilterNode | null>(null);
  const gpuNoise = useRef<OscillatorNode | null>(null);
  const gpuGain = useRef<GainNode | null>(null);

  const initAudio = () => {
    if (audioCtx.current) return;

    audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    masterGain.current = audioCtx.current.createGain();
    masterGain.current.gain.value = 0.05;
    masterGain.current.connect(audioCtx.current.destination);

    filter.current = audioCtx.current.createBiquadFilter();
    filter.current.type = 'lowpass';
    filter.current.frequency.value = 200;
    filter.current.Q.value = 1;
    filter.current.connect(masterGain.current);

    oscillator.current = audioCtx.current.createOscillator();
    oscillator.current.type = 'triangle';
    oscillator.current.frequency.value = 164;
    oscillator.current.connect(filter.current);
    oscillator.current.start();

    // GPU Specific Noise Component
    gpuGain.current = audioCtx.current.createGain();
    gpuGain.current.gain.value = 0;
    gpuGain.current.connect(masterGain.current);

    gpuNoise.current = audioCtx.current.createOscillator();
    gpuNoise.current.type = 'sawtooth';
    gpuNoise.current.frequency.value = 880;
    gpuNoise.current.connect(gpuGain.current);
    gpuNoise.current.start();

    setAudioEnabled(true);
  };

  const toggleAudio = () => {
    if (!audioCtx.current) {
      initAudio();
    } else {
      if (audioCtx.current.state === 'suspended') {
        audioCtx.current.resume();
        setAudioEnabled(true);
      } else {
        audioCtx.current.suspend();
        setAudioEnabled(false);
      }
    }
  };

  useEffect(() => {
    // --- GSAP Parallax Logic ---
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;

    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        const speed = STACK[i].parallaxSpeed;

        gsap.to(card, {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        });

        gsap.fromTo(card,
          { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
          {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, containerRef);

    // --- Canvas Particle Logic ---
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 80;

    class Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      color: string;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 1.5 + 0.5;
        this.density = (Math.random() * 35) + 5;
        this.color = '#6366f1';
      }

      update(isGPUMode: boolean) {
        let dx = mouseRef.current.x - this.x;
        let dy = mouseRef.current.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = 300;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < maxDistance) {
          this.x -= directionX;
          this.y -= directionY;
        } else {
          if (this.x !== this.baseX) {
            let dx = this.x - this.baseX;
            this.x -= dx / 25;
          }
          if (this.y !== this.baseY) {
            let dy = this.y - this.baseY;
            this.y -= dy / 25;
          }
        }

        if (isGPUMode) {
          this.color = '#10b981';
        } else {
          this.color = '#6366f1';
        }
      }

      draw() {
        if (!canvasCtx) return;
        canvasCtx.fillStyle = this.color;
        canvasCtx.beginPath();
        canvasCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        canvasCtx.closePath();
        canvasCtx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    };

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      canvas.width = containerRef.current.offsetWidth;
      canvas.height = containerRef.current.offsetHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const animate = () => {
      if (!canvasCtx || !canvas) return;
      canvasCtx.clearRect(0, 0, canvas.width, canvas.height);

      const hoveredElement = document.querySelector('.spotlight-card:hover');
      const activeLayerId = hoveredElement?.getAttribute('data-layer');
      const isGPUMode = activeLayerId === 'gpu';

      // Update Audio Parameters based on interaction
      if (audioCtx.current && audioEnabled) {
        const activeLayer = STACK.find(s => s.id === activeLayerId);
        if (activeLayer) {
          const targetFreq = activeLayer.frequency;
          oscillator.current?.frequency.setTargetAtTime(targetFreq, audioCtx.current.currentTime, 0.1);
          filter.current?.frequency.setTargetAtTime(1200, audioCtx.current.currentTime, 0.2);
        } else {
          oscillator.current?.frequency.setTargetAtTime(164, audioCtx.current.currentTime, 0.3);
          filter.current?.frequency.setTargetAtTime(200, audioCtx.current.currentTime, 0.3);
        }

        if (isGPUMode) {
          gpuGain.current?.gain.setTargetAtTime(0.04, audioCtx.current.currentTime, 0.1);
          filter.current?.Q.setTargetAtTime(10, audioCtx.current.currentTime, 0.1);
        } else {
          gpuGain.current?.gain.setTargetAtTime(0, audioCtx.current.currentTime, 0.2);
          filter.current?.Q.setTargetAtTime(1, audioCtx.current.currentTime, 0.2);
        }
      }

      // Draw Connections
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 200) {
            canvasCtx.strokeStyle = isGPUMode ? `rgba(16, 185, 129, ${0.35 - (distance / 200) * 0.35})` : `rgba(99, 102, 241, ${0.35 - (distance / 200) * 0.35})`;
            canvasCtx.lineWidth = 0.4;
            canvasCtx.beginPath();
            canvasCtx.moveTo(particles[a].x, particles[a].y);
            canvasCtx.lineTo(particles[b].x, particles[b].y);
            canvasCtx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.update(!!isGPUMode);
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [audioEnabled]);

  return (
    <section id="techstack-section" ref={containerRef} className="py-56 bg-[#020617] relative overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen" />

      {/* Audio Toggle Interface */}
      <div className="absolute top-10 right-10 z-50 flex items-center gap-4">
        <div className="flex flex-col items-end gap-1">
          <span className="hud-text text-[8px] opacity-40">Ambient_Orchestration</span>
          <div className="flex gap-0.5 h-3 items-end">
            {[1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className={`w-0.5 bg-indigo-500/50 transition-all duration-300 ${audioEnabled ? 'animate-bounce' : 'h-1 opacity-20'}`}
                style={{ height: audioEnabled ? `${Math.random() * 100}%` : '2px', animationDelay: `${i * 0.1}s` }}
              ></div>
            ))}
          </div>
        </div>
        <button
          onClick={toggleAudio}
          className={`w-12 h-12 flex items-center justify-center border transition-all duration-500 ${audioEnabled ? 'border-indigo-500 bg-indigo-500/10 text-white' : 'border-white/10 text-slate-500 hover:border-white/30'}`}
        >
          {audioEnabled ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
          )}
        </button>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-indigo-600/5 blur-[220px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-emerald-600/5 blur-[220px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-40">
          <span className="hud-text mb-8 block text-indigo-500">Expert Infrastructure Map</span>
          <h2 className="text-6xl md:text-[8rem] font-black text-white tracking-tighter mb-10 leading-none">
            SCALING THE <br />
            <span className="text-slate-600 italic">IMPOSSIBLE.</span>
          </h2>
          <p className="text-slate-400 text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
            A high-density stack designed for microscopic latency.
            We leverage specialized hardware to process reliability signals at machine speed.
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col gap-10 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 -translate-x-1/2 hidden md:block"></div>

          {STACK.map((layer, i) => (
            <div
              key={layer.id}
              data-layer={layer.id}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="p-14 bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-none hover:bg-slate-900/60 transition-all duration-700 group flex flex-col lg:flex-row lg:items-center justify-between gap-12 spotlight-card relative z-10 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${layer.glowColor ? 'border-emerald-500/50' : 'border-indigo-500/50'}`}></div>
              <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${layer.glowColor ? 'border-emerald-500/50' : 'border-indigo-500/50'}`}></div>

              <div className="flex-grow">
                <div className="flex items-center gap-4 mb-6">
                  <span className={`hud-text opacity-100 ${layer.accentColor || 'text-indigo-500'}`}>{layer.label}</span>
                  <div className="h-px flex-grow bg-white/5 lg:hidden"></div>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 group-hover:text-indigo-400 transition-colors duration-500 tracking-tighter uppercase">{layer.name}</h3>
                <p className="text-slate-500 text-lg font-medium mb-8 max-w-xl leading-relaxed group-hover:text-slate-300 transition-colors">{layer.desc}</p>

                {layer.isGPU && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/5 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-700">
                    {[
                      { label: 'VRAM_UTZ', val: '84.2%' },
                      { label: 'TFLOPS_IN', val: '312.4' },
                      { label: 'KERN_LAT', val: '0.04ms' },
                      { label: 'MIG_INST', val: 'Active/07' }
                    ].map(m => (
                      <div key={m.label} className="space-y-2">
                        <span className="mono text-[8px] font-black text-slate-600 uppercase tracking-widest">{m.label}</span>
                        <div className="text-sm font-black text-emerald-400 mono">{m.val}</div>
                        <div className="w-full h-1 bg-white/5 overflow-hidden">
                          <div className="h-full bg-emerald-500/40 animate-data-bar" style={{ animationDelay: Math.random() + 's' }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col lg:items-end gap-6 shrink-0">
                <div className="flex flex-wrap lg:justify-end gap-3">
                  {layer.tech.split(' • ').map(t => (
                    <span
                      key={t}
                      className={`px-5 py-2 bg-black/40 border border-white/5 text-[10px] mono font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap transition-all duration-500
                        ${layer.glowColor ? 'group-hover:border-emerald-500/30 group-hover:text-emerald-300' : 'group-hover:border-indigo-500/30 group-hover:text-indigo-300'}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="hidden lg:flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
                  <span className={`mono text-[9px] font-black uppercase tracking-[0.3em] ${layer.accentColor || 'text-indigo-500'}`}>Operational_Node_V{STACK.length - i}</span>
                  <div className={`w-1.5 h-1.5 rounded-full dot-pulse ${layer.glowColor || 'bg-indigo-500'}`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
