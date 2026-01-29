import React from 'react';

export const ReleaseNotesPage: React.FC = () => {
  const releases = [
    {
      version: '3.2.0',
      date: 'January 2026',
      type: 'major',
      features: [
        { title: 'GPU Acceleration Layer', desc: 'CUDA-optimized inference for 10x faster anomaly detection' },
        { title: 'Multi-Region Failover', desc: 'Automatic cross-region traffic routing' },
        { title: 'Cost Forecasting', desc: '30-day infrastructure cost predictions with 95% accuracy' },
      ],
      improvements: [
        'Reduced MTTR by 40% with improved reasoning chains',
        'Enhanced Slack bot with interactive incident timelines',
        'New dashboard widgets for real-time cost tracking',
      ],
      fixes: [
        'Fixed memory leak in long-running Prometheus scrapers',
        'Resolved race condition in auto-scaling decisions',
        'Corrected timezone handling in postmortem reports',
      ]
    },
    {
      version: '3.1.5',
      date: 'December 2025',
      type: 'minor',
      features: [],
      improvements: [
        'Kubernetes CRD v2 - Native operator for GitOps workflows',
        'Enhanced Postmortems - Now includes code-level stack traces',
        'Webhook Support - Custom HTTP callbacks for all events',
      ],
      fixes: [
        'Fixed false positives in cache invalidation logic',
        'Improved handling of bursty traffic patterns',
        'Resolved SSL certificate renewal edge cases',
      ]
    },
    {
      version: '3.1.0',
      date: 'November 2025',
      type: 'major',
      features: [
        { title: 'Incident Memory Graph', desc: 'Historical pattern recognition across all incidents' },
        { title: 'Shadow Canary Deploys', desc: 'Zero-risk deployment testing with traffic mirroring' },
        { title: 'Business-Aware Policies', desc: 'Time-based rules (e.g., no scaling during peak hours)' },
      ],
      improvements: [
        '60% faster graph traversal for root cause analysis',
        'New API endpoints for programmatic access',
        'Improved mobile responsiveness for dashboard',
      ],
      fixes: []
    },
    {
      version: '3.0.0',
      date: 'October 2025',
      type: 'major',
      features: [
        { title: 'Expert Reasoning v2', desc: 'Advanced logic engine with custom protocol fine-tuning' },
        { title: 'Real-time Service Mesh', desc: 'Live topology visualization' },
        { title: 'Economic Guardrails', desc: 'Runway-aware cost optimization' },
        { title: 'Expert Remediation v2', desc: '95%+ precision expert-monitored actions' },
      ],
      improvements: [],
      fixes: [],
      breaking: [
        'API v2 endpoints (v1 deprecated, sunset March 2026)',
        'New authentication flow (OAuth 2.0 required)',
        'Updated Kubernetes operator (requires v1.24+)',
      ]
    },
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20">
            <span className="hud-text mb-6 block">Product Updates</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              RELEASE <span className="text-indigo-500">NOTES</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed font-medium">
              Stay up to date with the latest features, improvements, and bug fixes.
            </p>
          </div>

          <div className="space-y-12">
            {releases.map((release, idx) => (
              <div key={idx} className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-4xl font-black text-white tracking-tight">v{release.version}</h2>
                      <span className={`px-4 py-1 text-xs font-black tracking-widest uppercase rounded-full
                        ${release.type === 'major'
                          ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400'
                          : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                        }`}>
                        {release.type}
                      </span>
                    </div>
                    <p className="text-slate-500 font-bold">{release.date}</p>
                  </div>
                </div>

                {release.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      Major Features
                    </h3>
                    <div className="space-y-4">
                      {release.features.map((feature, i) => (
                        <div key={i} className="p-4 bg-black/20 border border-white/5 rounded-xl">
                          <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                          <p className="text-slate-500 text-sm">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {release.improvements.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      Improvements
                    </h3>
                    <ul className="space-y-3">
                      {release.improvements.map((improvement, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                          <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 mt-0.5 shrink-0">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {release.fixes.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-black text-white mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      Bug Fixes
                    </h3>
                    <ul className="space-y-3">
                      {release.fixes.map((fix, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                          <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mt-0.5 shrink-0">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          {fix}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {release.breaking && release.breaking.length > 0 && (
                  <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-xl">
                    <h3 className="text-lg font-black text-red-400 mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      Breaking Changes
                    </h3>
                    <ul className="space-y-2">
                      {release.breaking.map((change, i) => (
                        <li key={i} className="text-red-300 text-sm flex items-start gap-2">
                          <span className="text-red-500 mt-1">•</span>
                          {change}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-20 p-10 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl text-center">
            <h3 className="text-2xl font-black text-white mb-4">Want to stay updated?</h3>
            <p className="text-slate-400 mb-8">
              Subscribe to our changelog to get notified about new releases and features.
            </p>
            <a href="#contact" className="inline-block px-8 py-4 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform">
              Subscribe to Updates
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
