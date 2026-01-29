import React from 'react';

export const SupportPage: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 text-center">
            <span className="hud-text mb-6 block">Customer Support</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              CONTACT <span className="text-indigo-500">SUPPORT</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed font-medium max-w-3xl mx-auto">
              Need help? We're here for you 24/7. Choose the support channel that works best for you.
            </p>
          </div>

          {/* Support Channels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all">
              <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Email Support</h3>
              <p className="text-slate-400 mb-6">Get help via email. We respond within our SLA times.</p>
              <a href="mailto:support@yoursre.com" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
                support@yoursre.com
              </a>
            </div>

            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Slack Community</h3>
              <p className="text-slate-400 mb-6">Join our community Slack for peer support and tips.</p>
              <a href="https://slack.yoursre.com" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
                Join Slack →
              </a>
            </div>

            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all">
              <div className="w-16 h-16 bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Documentation</h3>
              <p className="text-slate-400 mb-6">Comprehensive guides, tutorials, and API references.</p>
              <a href="https://docs.yoursre.com" className="text-violet-400 font-bold hover:text-violet-300 transition-colors">
                View Docs →
              </a>
            </div>

            <div className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all">
              <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 rounded-2xl mb-6">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Status Page</h3>
              <p className="text-slate-400 mb-6">Real-time system status and incident updates.</p>
              <a href="https://status.yoursre.com" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
                Check Status →
              </a>
            </div>
          </div>

          {/* Response Times */}
          <div className="mb-20">
            <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Response Times by Plan</h2>
            <div className="space-y-6">
              {[
                {
                  plan: 'Starter',
                  response: '24 hours',
                  critical: 'N/A',
                  channels: ['Email support'],
                  color: 'indigo'
                },
                {
                  plan: 'Scale',
                  response: '4 hours',
                  critical: '1 hour',
                  channels: ['Email support', 'Dedicated Slack channel', 'Priority queue'],
                  color: 'emerald'
                },
                {
                  plan: 'Enterprise',
                  response: '1 hour',
                  critical: '15 minutes',
                  channels: ['24/7 phone support', 'Dedicated SRE', 'Emergency hotline', 'All Scale features'],
                  color: 'violet'
                },
              ].map((tier, idx) => (
                <div key={idx} className={`p-8 bg-slate-900/30 border border-${tier.color}-500/20 rounded-2xl`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{tier.plan}</h3>
                      <span className="text-[9px] mono font-bold text-slate-500 tracking-widest uppercase">Expert Protocols Verified</span>
                      <div className="flex gap-4">
                        <div>
                          <span className="text-slate-500 text-sm font-bold">Standard Response:</span>
                          <span className={`text-${tier.color}-400 font-black ml-2`}>{tier.response}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 text-sm font-bold">Critical Issues:</span>
                          <span className={`text-${tier.color}-400 font-black ml-2`}>{tier.critical}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-3">Support Channels:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {tier.channels.map((channel, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${tier.color}-400`}></div>
                          {channel}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-12 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-3xl mb-20">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 rounded-2xl shrink-0">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Emergency Contact</h3>
                <p className="text-slate-400 mb-6">
                  For critical production issues affecting Enterprise customers only:
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="text-slate-500 font-bold">Phone:</span>
                    <a href="tel:+15551234567" className="text-red-400 font-black ml-3 hover:text-red-300 transition-colors">
                      +1 (555) 123-4567
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500 font-bold">Emergency Slack:</span>
                    <span className="text-red-400 font-black ml-3">#enterprise-emergency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: 'What qualifies as a critical issue?',
                  a: 'Critical issues are production outages, data loss, or security incidents that significantly impact your business operations.'
                },
                {
                  q: 'Can I upgrade my support plan?',
                  a: 'Yes! You can upgrade to a higher tier at any time. Changes take effect immediately, and you\'ll be prorated for the current billing period.'
                },
                {
                  q: 'Do you offer phone support?',
                  a: 'Phone support is available exclusively for Enterprise customers. Scale and Starter plans have email and Slack support.'
                },
                {
                  q: 'What are your support hours?',
                  a: 'Email and Slack support: 24/7. Phone support (Enterprise only): 24/7 with dedicated on-call rotation.'
                },
                {
                  q: 'How do I escalate an issue?',
                  a: 'Reply to any support email with "URGENT" in the subject line, or use your dedicated Slack channel (Scale/Enterprise).'
                },
                {
                  q: 'Do you provide implementation support?',
                  a: 'Yes! All plans include onboarding support. Enterprise customers get dedicated implementation engineering.'
                },
              ].map((faq, idx) => (
                <div key={idx} className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all">
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight">{faq.q}</h3>
                  <p className="text-slate-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
