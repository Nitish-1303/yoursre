import React from 'react';
import { SectionHeader } from './shared/SectionHeader';

const TIERS = [
  {
    name: 'Starter',
    price: '$499',
    desc: 'For early-stage engineering teams.',
    features: ['10 Compute Nodes', 'Slack Remediation', 'Basic Postmortems'],
    cta: 'Get Started',
    premium: false
  },
  {
    name: 'Scale',
    price: '$1,999',
    desc: 'Advanced system operations.',
    features: ['Unlimited Nodes', 'Anomaly Engine', 'Auto-Scaling Control', 'Priority Support'],
    cta: 'Get Scaling',
    premium: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Security-first architecture.',
    features: ['Dedicated Instance', 'On-Prem Hosting', 'Custom Integrations', '24/7 Support'],
    cta: 'Contact Sales',
    premium: false
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-[#020617]">
      <div className="container mx-auto px-6">
        <SectionHeader
          badge="Pricing"
          title="SIMPLE PRICING. NO SURPRISES."
          subtitle="Choose a plan that scales with your infrastructure. Flexible, transparent, and built for builders."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-10 rounded-[2.5rem] border transition-all duration-500 overflow-hidden flex flex-col justify-between
                ${tier.premium ? 'bg-indigo-600/10 border-indigo-500/50 shadow-2xl shadow-indigo-500/10 scale-105 z-10' : 'bg-slate-900/40 border-white/5 hover:border-white/10'}`}
            >
              {tier.premium && (
                <div className="absolute top-6 right-8 text-[10px] font-black text-indigo-400 tracking-[0.2em] uppercase">Most Popular</div>
              )}

              <div>
                <h3 className="text-white font-black text-2xl mb-1 tracking-tight">{tier.name}</h3>
                <p className="text-slate-500 text-sm font-semibold mb-8 uppercase tracking-tighter">{tier.desc}</p>

                <div className="flex items-baseline gap-1 mb-10">
                  <span className="text-5xl font-black text-white">{tier.price}</span>
                  {tier.price !== 'Custom' && <span className="text-slate-500 font-bold text-sm">/mo</span>}
                </div>

                <ul className="space-y-4 mb-12">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full py-5 rounded-2xl text-center font-black transition-all hover:scale-[1.02] active:scale-95
                  ${tier.premium ? 'bg-white text-black shadow-xl shadow-white/5' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
