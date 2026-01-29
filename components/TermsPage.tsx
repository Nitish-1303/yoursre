import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20">
            <span className="hud-text mb-6 block">Legal Documentation</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              TERMS OF <span className="text-indigo-500">SERVICE</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Last updated: January 28, 2026
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">1. Acceptance of Terms</h2>
              <p className="text-slate-400 leading-relaxed">
                By accessing or using YourSRE's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">2. Service Description</h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                YourSRE provides an expert-managed Site Reliability Engineering platform that includes:
              </p>
              <ul className="space-y-2 text-slate-400 ml-6">
                <li className="list-disc">Automated infrastructure monitoring and anomaly detection</li>
                <li className="list-disc">Expert-driven incident prediction and prevention</li>
                <li className="list-disc">Advanced remediation capabilities</li>
                <li className="list-disc">Incident postmortem generation</li>
                <li className="list-disc">Cost optimization recommendations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">3. Account Registration</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>To use our services, you must:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Provide accurate and complete registration information</li>
                  <li className="list-disc">Maintain the security of your account credentials</li>
                  <li className="list-disc">Be at least 18 years old or have parental consent</li>
                  <li className="list-disc">Represent a legitimate business entity</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">4. Acceptable Use</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>You agree not to:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Use the service for illegal purposes</li>
                  <li className="list-disc">Attempt to gain unauthorized access to our systems</li>
                  <li className="list-disc">Interfere with or disrupt the service</li>
                  <li className="list-disc">Reverse engineer or copy our software</li>
                  <li className="list-disc">Resell or redistribute our services without permission</li>
                  <li className="list-disc">Use the service to harm others or violate their rights</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">5. Billing and Payment</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Subscription fees are billed monthly or annually based on your chosen plan. You agree to:</p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Provide valid payment information</li>
                  <li className="list-disc">Pay all fees when due</li>
                  <li className="list-disc">Accept automatic renewal unless cancelled</li>
                  <li className="list-disc">Pay any applicable taxes</li>
                </ul>
                <p className="mt-4">
                  Refunds are provided on a case-by-case basis. Contact support@yoursre.com for refund requests.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">6. Service Level Agreement (SLA)</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { plan: 'Starter', uptime: '99.5%' },
                    { plan: 'Scale', uptime: '99.9%' },
                    { plan: 'Enterprise', uptime: '99.99%' },
                  ].map((item, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-3xl font-black text-indigo-400 mb-2">{item.uptime}</div>
                      <div className="text-slate-500 text-sm font-bold uppercase">{item.plan}</div>
                    </div>
                  ))}
                </div>
                <p className="text-slate-400 text-sm mt-6 text-center">
                  SLA credits available for downtime exceeding these thresholds
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">7. Data Ownership and License</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  You retain all rights to your data. By using our service, you grant us a limited license to process your data solely to provide our services.
                </p>
                <p>
                  We may use anonymized, aggregated data for service improvement and analytics.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">8. Intellectual Property</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  All intellectual property rights in the YourSRE platform, including software, algorithms, and documentation, belong to YourSRE, Inc.
                </p>
                <p>
                  You may not copy, modify, or create derivative works without our written permission.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">9. Limitation of Liability</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, YOURSRE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, DATA LOSS, OR BUSINESS INTERRUPTION.
                </p>
                <p>
                  Our total liability shall not exceed the amount you paid us in the 12 months preceding the claim.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">10. Warranty Disclaimer</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">11. Termination</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Either party may terminate this agreement at any time. Upon termination:
                </p>
                <ul className="space-y-2 ml-6">
                  <li className="list-disc">Your access to the service will be revoked</li>
                  <li className="list-disc">You remain responsible for any outstanding fees</li>
                  <li className="list-disc">We will retain your data per our retention policy</li>
                  <li className="list-disc">You may request data export within 30 days</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">12. Governing Law</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  These terms are governed by the laws of the State of California, USA, without regard to conflict of law principles. Any disputes shall be resolved in the courts of San Francisco County, California.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">13. Changes to Terms</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  We may modify these terms at any time. We will notify you of material changes via email or through the platform. Continued use after changes constitutes acceptance.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">14. Contact Information</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <p className="text-slate-400 mb-6">
                  For questions about these Terms of Service, contact us:
                </p>
                <div className="space-y-3 text-slate-300">
                  <div>
                    <span className="font-bold text-white">Email:</span>
                    <a href="mailto:legal@yoursre.com" className="text-indigo-400 hover:text-indigo-300 ml-2">legal@yoursre.com</a>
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
