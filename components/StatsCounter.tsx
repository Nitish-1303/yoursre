import React, { useState, useEffect, useRef } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const STATS: Stat[] = [
  { value: 99.99, suffix: '%', label: 'Average Uptime', prefix: '' },
  { value: 80, suffix: '%', label: 'MTTR Reduction', prefix: '' },
  { value: 42, suffix: '+', label: 'Customers', prefix: '' },
  { value: 10, suffix: 'M+', label: 'Events Processed', prefix: '' },
];

export const StatsCounter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    STATS.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.min(increment * currentStep, stat.value);
          return newCounts;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-32 bg-[#020617] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="hud-text mb-6 block">Platform Metrics</span>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
              PROVEN <span className="text-indigo-500">RESULTS</span>
            </h2>
            <p className="text-slate-400 text-xl">Real numbers from real customers</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl text-center hover:border-indigo-500/20 transition-all duration-500 spotlight-card"
              >
                <div className="text-5xl md:text-6xl font-black text-indigo-400 mb-4 mono">
                  {stat.prefix}
                  {stat.suffix === 'M+'
                    ? counts[idx].toFixed(0)
                    : stat.value < 100
                      ? counts[idx].toFixed(2)
                      : counts[idx].toFixed(0)
                  }
                  {stat.suffix}
                </div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
