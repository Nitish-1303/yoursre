import React from 'react';

const TESTIMONIALS = [
  {
    quote: "YourSRE reduced our MTTR by 85% in the first month. The expert-led incident detection is genuinely impressive. It's like having a senior SRE on call 24/7.",
    author: "Sarah Chen",
    role: "CTO",
    company: "TechFlow",
    image: "https://i.pravatar.cc/150?u=sarah",
    stats: { metric: "85%", label: "MTTR Reduction" }
  },
  {
    quote: "We went from 3 production incidents per week to zero. The predictive scaling alone saved us $40k/month in infrastructure costs. Best investment we've made.",
    author: "Marcus Rodriguez",
    role: "VP Engineering",
    company: "DataStream",
    image: "https://i.pravatar.cc/150?u=marcus",
    stats: { metric: "$40k", label: "Monthly Savings" }
  },
  {
    quote: "The expert remediation protocol is a game-changer. Our team can finally focus on building features instead of firefighting. YourSRE pays for itself 10x over.",
    author: "Emily Watson",
    role: "Head of Infrastructure",
    company: "CloudNative Inc",
    image: "https://i.pravatar.cc/150?u=emily",
    stats: { metric: "99.99%", label: "Uptime Achieved" }
  },
  {
    quote: "Setup took 12 minutes. Within a week, it caught a critical database issue that would have cost us millions in downtime. The ROI is undeniable.",
    author: "David Kim",
    role: "Founder & CEO",
    company: "StartupX",
    image: "https://i.pravatar.cc/150?u=david",
    stats: { metric: "12min", label: "Setup Time" }
  },
  {
    quote: "As a Series A startup, we can't afford a full SRE team. YourSRE gives us enterprise-grade reliability at a fraction of the cost. It's like magic.",
    author: "Lisa Thompson",
    role: "Co-Founder",
    company: "GrowthLabs",
    image: "https://i.pravatar.cc/150?u=lisa",
    stats: { metric: "10x", label: "Cost Efficiency" }
  },
  {
    quote: "The postmortem reports are better than what our senior engineers write. Detailed, actionable, and generated in seconds. Investors love our reliability metrics now.",
    author: "James Park",
    role: "Engineering Manager",
    company: "ScaleUp",
    image: "https://i.pravatar.cc/150?u=james",
    stats: { metric: "100%", label: "Incident Coverage" }
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-[#030712] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="hud-text mb-6 block">Customer Success Stories</span>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
            TRUSTED BY <span className="text-indigo-500">INNOVATORS</span>
          </h2>
          <p className="text-slate-400 text-xl leading-relaxed font-medium">
            Join 42+ high-growth startups that trust YourSRE to keep their infrastructure reliable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-8 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all duration-500 flex flex-col spotlight-card"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full border-2 border-indigo-500/20"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.author}</h4>
                  <p className="text-slate-500 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <blockquote className="text-slate-300 leading-relaxed mb-6 flex-grow">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <span className="text-slate-500 font-bold text-sm">{testimonial.company}</span>
                <div className="text-right">
                  <div className="text-2xl font-black text-indigo-400">{testimonial.stats.metric}</div>
                  <div className="text-slate-600 text-xs font-bold uppercase tracking-wider">{testimonial.stats.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform shadow-xl"
          >
            Join These Success Stories
          </a>
        </div>
      </div>
    </section>
  );
};
