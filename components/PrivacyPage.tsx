import React from 'react';

export const PrivacyPage: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20">
            <span className="hud-text mb-6 block">Legal Documentation</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              PRIVACY <span className="text-indigo-500">SHIELD</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Last updated: January 28, 2026
            </p>
          </div>

          {/* Security Overview */}
          <div className="mb-16 p-10 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Our Commitment to Security</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              YourSRE is committed to protecting your data with enterprise-grade security measures. We employ industry-leading practices to ensure your infrastructure data remains secure and private.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>, text: 'AES-256 encryption at rest' },
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>, text: 'TLS 1.3 in transit' },
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, text: 'SOC 2 Type II certified' },
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, text: 'GDPR compliant' },
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>, text: 'HIPAA ready (Enterprise)' },
                { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>, text: 'Quarterly security audits' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-black/20 border border-white/5 rounded-xl">
                  <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-white font-bold text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">1. Information We Collect</h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Account Information</h3>
                  <p>When you create an account, we collect your name, email address, company name, and billing information.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Infrastructure Data</h3>
                  <p>We collect telemetry data from your infrastructure including metrics, logs, and traces necessary to provide our service. This data is encrypted and stored securely.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Usage Information</h3>
                  <p>We collect information about how you use our platform, including features accessed, API calls made, and interaction patterns.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">2. How We Use Your Information</h2>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-1 shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <span>Provide and improve our expert-led SRE services</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-1 shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <span>Detect and prevent infrastructure incidents</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-1 shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <span>Generate incident reports and recommendations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-1 shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <span>Communicate with you about service updates and support</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-1 shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </div>
                  <span>Process billing and payments</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">3. Data Storage and Security</h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  All data is encrypted at rest using AES-256 encryption and in transit using TLS 1.3. We use industry-standard security practices including:
                </p>
                <ul className="space-y-3 ml-6">
                  <li className="list-disc">Zero-knowledge architecture for infrastructure credentials</li>
                  <li className="list-disc">Regular penetration testing and security audits</li>
                  <li className="list-disc">Multi-factor authentication for all accounts</li>
                  <li className="list-disc">Role-based access control (RBAC)</li>
                  <li className="list-disc">Automated security monitoring and alerting</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">4. Data Retention</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>We retain your data for different periods based on your plan:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                  {[
                    { plan: 'Starter', retention: '7 days' },
                    { plan: 'Scale', retention: '90 days' },
                    { plan: 'Enterprise', retention: 'Unlimited' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-xl text-center">
                      <div className="text-2xl font-black text-indigo-400 mb-2">{item.retention}</div>
                      <div className="text-slate-500 text-sm font-bold uppercase">{item.plan}</div>
                    </div>
                  ))}
                </div>
                <p>You can request deletion of your data at any time by contacting privacy@yoursre.com.</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">5. Data Sharing</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>We do not sell your data. We may share your information only in the following circumstances:</p>
                <ul className="space-y-3 ml-6">
                  <li className="list-disc">With your explicit consent</li>
                  <li className="list-disc">With service providers who assist in our operations (under strict confidentiality agreements)</li>
                  <li className="list-disc">To comply with legal obligations</li>
                  <li className="list-disc">To protect our rights and prevent fraud</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">6. Your Rights</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>You have the right to:</p>
                <ul className="space-y-3 ml-6">
                  <li className="list-disc">Access your personal data</li>
                  <li className="list-disc">Correct inaccurate data</li>
                  <li className="list-disc">Request deletion of your data</li>
                  <li className="list-disc">Export your data (data portability)</li>
                  <li className="list-disc">Opt-out of marketing communications</li>
                  <li className="list-disc">Object to automated decision-making</li>
                </ul>
                <p className="mt-6">
                  To exercise these rights, contact us at <a href="mailto:privacy@yoursre.com" className="text-indigo-400 hover:text-indigo-300 font-bold">privacy@yoursre.com</a>
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">7. Cookies and Tracking</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  We use essential cookies to provide our service and optional analytics cookies to improve user experience.
                  See our <a href="#cookie-policy" className="text-indigo-400 hover:text-indigo-300 font-bold">Cookie Policy</a> for details.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">8. International Data Transfers</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Your data may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place, including:
                </p>
                <ul className="space-y-3 ml-6">
                  <li className="list-disc">Standard Contractual Clauses (SCCs) for EU data</li>
                  <li className="list-disc">Privacy Shield certification (where applicable)</li>
                  <li className="list-disc">Data residency options for Enterprise customers</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">9. Changes to This Policy</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through our platform.
                  Continued use of our service after changes constitutes acceptance of the updated policy.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">10. Contact Us</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <p className="text-slate-400 mb-6">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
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
                  <div>
                    <span className="font-bold text-white">Data Protection Officer:</span>
                    <a href="mailto:dpo@yoursre.com" className="text-indigo-400 hover:text-indigo-300 ml-2">dpo@yoursre.com</a>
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
