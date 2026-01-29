import React from 'react';

export const CookiePolicyPage: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20">
            <span className="hud-text mb-6 block">Legal Documentation</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              COOKIE <span className="text-indigo-500">POLICY</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Last updated: January 28, 2026
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">What Are Cookies?</h2>
              <p className="text-slate-400 leading-relaxed">
                Cookies are small text files stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our service.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Types of Cookies We Use</h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Essential Cookies',
                    desc: 'Required for the website to function properly. These cannot be disabled.',
                    examples: ['Authentication tokens', 'Session management', 'Security features'],
                    color: 'indigo'
                  },
                  {
                    title: 'Analytics Cookies',
                    desc: 'Help us understand how visitors interact with our website.',
                    examples: ['Page views', 'Click tracking', 'User flow analysis'],
                    color: 'emerald'
                  },
                  {
                    title: 'Functional Cookies',
                    desc: 'Remember your preferences and settings.',
                    examples: ['Language preferences', 'Theme selection', 'Dashboard layout'],
                    color: 'violet'
                  },
                  {
                    title: 'Marketing Cookies',
                    desc: 'Track your activity to show relevant advertisements.',
                    examples: ['Ad targeting', 'Campaign tracking', 'Conversion pixels'],
                    color: 'amber'
                  },
                ].map((category, idx) => (
                  <div key={idx} className={`p-8 bg-slate-900/30 border border-${category.color}-500/20 rounded-2xl`}>
                    <h3 className={`text-2xl font-black text-white mb-3 tracking-tight`}>{category.title}</h3>
                    <p className="text-slate-400 mb-4">{category.desc}</p>
                    <div>
                      <h4 className="text-white font-bold text-sm mb-2">Examples:</h4>
                      <ul className="space-y-2">
                        {category.examples.map((example, i) => (
                          <li key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                            <div className={`w-1.5 h-1.5 rounded-full bg-${category.color}-400`}></div>
                            {example}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Third-Party Cookies</h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                We use services from third parties that may set their own cookies:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { service: 'Google Analytics', purpose: 'Website analytics' },
                  { service: 'Stripe', purpose: 'Payment processing' },
                  { service: 'Intercom', purpose: 'Customer support chat' },
                  { service: 'LinkedIn', purpose: 'Marketing and analytics' },
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-xl">
                    <h4 className="text-white font-bold mb-1">{item.service}</h4>
                    <p className="text-slate-500 text-sm">{item.purpose}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Managing Cookies</h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  You can control and manage cookies in several ways:
                </p>
                <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                  <h4 className="text-white font-bold mb-4">Browser Settings</h4>
                  <p className="mb-4">Most browsers allow you to:</p>
                  <ul className="space-y-2 ml-6">
                    <li className="list-disc">View and delete cookies</li>
                    <li className="list-disc">Block third-party cookies</li>
                    <li className="list-disc">Block all cookies</li>
                    <li className="list-disc">Clear cookies when closing the browser</li>
                  </ul>
                </div>
                <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                  <h4 className="text-white font-bold mb-4">Our Cookie Preferences</h4>
                  <p className="mb-4">You can manage your cookie preferences through our cookie banner or settings panel.</p>
                  <button className="px-6 py-3 bg-indigo-500 text-white font-black rounded-xl hover:bg-indigo-600 transition-colors">
                    Manage Cookie Preferences
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Cookie Duration</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                  <h3 className="text-xl font-black text-white mb-3">Session Cookies</h3>
                  <p className="text-slate-400 text-sm">
                    Temporary cookies that expire when you close your browser. Used for essential functions like authentication.
                  </p>
                </div>
                <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                  <h3 className="text-xl font-black text-white mb-3">Persistent Cookies</h3>
                  <p className="text-slate-400 text-sm">
                    Remain on your device for a set period (typically 30 days to 2 years). Used for preferences and analytics.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Impact of Disabling Cookies</h2>
              <div className="p-8 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
                <p className="text-slate-400 leading-relaxed">
                  Disabling cookies may affect your experience on our website. Essential cookies are required for the site to function, and disabling them may prevent you from using certain features. Analytics and marketing cookies can be disabled without affecting core functionality.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Updates to This Policy</h2>
              <p className="text-slate-400 leading-relaxed">
                We may update this Cookie Policy from time to time. We will notify you of significant changes by posting a notice on our website or sending you an email.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Contact Us</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <p className="text-slate-400 mb-6">
                  If you have questions about our use of cookies, contact us:
                </p>
                <div className="space-y-3 text-slate-300">
                  <div>
                    <span className="font-bold text-white">Email:</span>
                    <a href="mailto:privacy@yoursre.com" className="text-indigo-400 hover:text-indigo-300 ml-2">privacy@yoursre.com</a>
                  </div>
                  <div>
                    <span className="font-bold text-white">Address:</span>
                    <span className="ml-2">YourSRE, Inc., 123 Market Street, Suite 400, San Francisco, CA 94103</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
