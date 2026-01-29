import React from 'react';

export const ScalePricingPage: React.FC = () => {
  const tiers = [
    {
      name: 'Starter',
      price: '$499',
      period: '/month',
      desc: 'Perfect for early-stage teams',
      features: [
        'Up to 10 compute nodes',
        'Slack remediation bot',
        'Basic postmortem generation',
        '7-day data retention',
        'Email support (24h response)',
        'Community Slack access',
      ],
      cta: 'Start Free Trial',
      highlight: false,
      bestFor: 'Pre-seed to seed stage startups'
    },
    {
      name: 'Scale',
      price: '$1,999',
      period: '/month',
      desc: 'Expert-led system operations',
      features: [
        'Unlimited compute nodes',
        'Expert Anomaly Engine with logic forecasting',
        'Precision auto-scaling with expert-defined thresholds',
        'Advanced postmortems with blast radius analysis',
        '90-day data retention',
        'Priority support (4h response, 1h critical)',
        'Custom integration support',
        'Dedicated Slack channel',
        'Monthly strategy calls',
      ],
      cta: 'Get Started',
      highlight: true,
      bestFor: 'Series A-B companies scaling rapidly'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'Security-first architecture',
      features: [
        'Dedicated instance (single-tenant)',
        'On-premise hosting option',
        'Custom integrations and workflows',
        '24/7 white-glove support with dedicated SRE',
        'Unlimited data retention',
        'SOC 2 Type II compliance',
        'HIPAA/PCI-DSS ready',
        'Custom SLA (up to 99.99%)',
        'Quarterly business reviews',
        'Training and onboarding',
      ],
      cta: 'Contact Sales',
      highlight: false,
      bestFor: 'Series C+ or regulated industries'
    },
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <span className="hud-text mb-6 block">Transparent Pricing</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              SCALE <span className="text-indigo-500">PRICING</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed font-medium max-w-3xl mx-auto">
              Fair, transparent pricing that grows with your infrastructure.
              No hidden fees, no surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {tiers.map((tier, idx) => (
              <div
                key={idx}
                className={`relative p-10 rounded-3xl border transition-all duration-500 flex flex-col
                  ${tier.highlight
                    ? 'bg-indigo-600/10 border-indigo-500/50 shadow-2xl shadow-indigo-500/10 scale-105 z-10'
                    : 'bg-slate-900/40 border-white/5 hover:border-white/10'
                  }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-indigo-500 text-white text-xs font-black tracking-widest uppercase rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-white font-black text-3xl mb-2 tracking-tight">{tier.name}</h3>
                  <p className="text-slate-500 text-sm font-semibold uppercase tracking-tight">{tier.desc}</p>
                </div>

                <div className="flex items-baseline gap-2 mb-10">
                  <span className="text-6xl font-black text-white">{tier.price}</span>
                  {tier.period && <span className="text-slate-500 font-bold text-lg">{tier.period}</span>}
                </div>

                <ul className="space-y-4 mb-12 flex-grow">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm font-medium">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500 mt-0.5 shrink-0">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mb-6 p-4 bg-black/20 border border-white/5 rounded-xl">
                  <p className="text-slate-400 text-xs font-bold">
                    <span className="text-white">Best for:</span> {tier.bestFor}
                  </p>
                </div>

                <a
                  href="#contact"
                  className={`w-full py-5 rounded-2xl text-center font-black transition-all hover:scale-[1.02] active:scale-95
                    ${tier.highlight
                      ? 'bg-white text-black shadow-xl shadow-white/5'
                      : 'bg-slate-800 text-white hover:bg-slate-700'
                    }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          {/* Volume Discounts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl">
              <h3 className="text-2xl font-black text-white mb-6 tracking-tight">Volume Discounts</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                  <span className="text-slate-300 font-bold">10-50 nodes</span>
                  <span className="text-emerald-400 font-black">10% off</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                  <span className="text-slate-300 font-bold">51-200 nodes</span>
                  <span className="text-emerald-400 font-black">20% off</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                  <span className="text-slate-300 font-bold">201+ nodes</span>
                  <span className="text-emerald-400 font-black">Custom pricing</span>
                </div>
              </div>
            </div>

            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl">
              <h3 className="text-2xl font-black text-white mb-6 tracking-tight">Annual Commitment Savings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                  <span className="text-slate-300 font-bold">Pay annually</span>
                  <span className="text-indigo-400 font-black">Save 15%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                  <span className="text-slate-300 font-bold">2-year commitment</span>
                  <span className="text-indigo-400 font-black">Save 25%</span>
                </div>
                <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl">
                  <p className="text-indigo-400 text-sm font-bold">
                    💡 Annual plans include priority onboarding and dedicated CSM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="p-12 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h3 className="text-3xl font-black text-white mb-10 text-center">Frequently Asked Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-bold mb-2">Can I change plans later?</h4>
                <p className="text-slate-400 text-sm">Yes, you can upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2">What's included in support?</h4>
                <p className="text-slate-400 text-sm">All plans include email support. Scale adds priority response times and dedicated Slack. Enterprise gets 24/7 phone support.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2">Do you offer a free trial?</h4>
                <p className="text-slate-400 text-sm">Yes! All plans come with a 14-day free trial. No credit card required to start.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2">What about data security?</h4>
                <p className="text-slate-400 text-sm">All plans include AES-256 encryption and SOC 2 compliance. Enterprise adds HIPAA/PCI-DSS certification.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
