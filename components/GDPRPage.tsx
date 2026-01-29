import React from 'react';

export const GDPRPage: React.FC = () => {
  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20">
            <span className="hud-text mb-6 block">Legal Documentation</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              GDPR <span className="text-indigo-500">COMPLIANCE</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              General Data Protection Regulation (GDPR) Compliance Statement
            </p>
          </div>

          <div className="mb-16 p-10 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Our Commitment to GDPR</h2>
            <p className="text-slate-300 leading-relaxed">
              YourSRE is fully committed to compliance with the General Data Protection Regulation (GDPR). We respect the privacy rights of individuals in the European Union and have implemented comprehensive measures to ensure your data is protected.
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Your GDPR Rights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
                    title: 'Right to Access',
                    desc: 'Request a copy of your personal data we hold'
                  },
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
                    title: 'Right to Rectification',
                    desc: 'Correct inaccurate or incomplete data'
                  },
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
                    title: 'Right to Erasure',
                    desc: 'Request deletion of your personal data'
                  },
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                    title: 'Right to Restrict Processing',
                    desc: 'Limit how we use your data'
                  },
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>,
                    title: 'Right to Data Portability',
                    desc: 'Receive your data in a machine-readable format'
                  },
                  {
                    icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>,
                    title: 'Right to Object',
                    desc: 'Object to processing of your data'
                  },
                ].map((right, idx) => (
                  <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all">
                    <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mb-3">
                      {right.icon}
                    </div>
                    <h3 className="text-lg font-black text-white mb-2 tracking-tight">{right.title}</h3>
                    <p className="text-slate-400 text-sm">{right.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">How to Exercise Your Rights</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <p className="text-slate-400 mb-6">
                  To exercise any of your GDPR rights, please contact our Data Protection Officer:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Email</h4>
                      <a href="mailto:dpo@yoursre.com" className="text-indigo-400 hover:text-indigo-300">dpo@yoursre.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl shrink-0">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Address</h4>
                      <p className="text-slate-400 text-sm">
                        Data Protection Officer<br />
                        YourSRE, Inc.<br />
                        123 Market Street, Suite 400<br />
                        San Francisco, CA 94103, USA
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-slate-500 text-sm mt-6">
                  We will respond to your request within 30 days as required by GDPR.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Legal Basis for Processing</h2>
              <div className="space-y-4">
                {[
                  {
                    basis: 'Contract Performance',
                    desc: 'Processing necessary to provide our services under our agreement with you'
                  },
                  {
                    basis: 'Legitimate Interest',
                    desc: 'Processing for fraud prevention, security, and service improvement'
                  },
                  {
                    basis: 'Consent',
                    desc: 'Processing based on your explicit consent (e.g., marketing communications)'
                  },
                  {
                    basis: 'Legal Obligation',
                    desc: 'Processing required to comply with legal requirements'
                  },
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-xl">
                    <h3 className="text-white font-bold mb-2">{item.basis}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Data Transfers</h2>
              <div className="space-y-6 text-slate-400 leading-relaxed">
                <p>
                  Your data may be transferred to and processed in countries outside the European Economic Area (EEA). We ensure appropriate safeguards are in place:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-900/30 border border-white/5 rounded-xl">
                    <h4 className="text-white font-bold mb-3">Standard Contractual Clauses</h4>
                    <p className="text-slate-400 text-sm">
                      We use EU-approved Standard Contractual Clauses (SCCs) for data transfers to third countries.
                    </p>
                  </div>
                  <div className="p-6 bg-slate-900/30 border border-white/5 rounded-xl">
                    <h4 className="text-white font-bold mb-3">Data Residency Options</h4>
                    <p className="text-slate-400 text-sm">
                      Enterprise customers can choose EU-only data residency to keep data within the EEA.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Data Protection Measures</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
                    title: 'Encryption',
                    desc: 'AES-256 at rest, TLS 1.3 in transit'
                  },
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>,
                    title: 'Access Control',
                    desc: 'Role-based access with MFA'
                  },
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
                    title: 'Audit Logs',
                    desc: 'Comprehensive activity logging'
                  },
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                    title: 'Security Testing',
                    desc: 'Regular penetration testing'
                  },
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
                    title: 'Staff Training',
                    desc: 'GDPR awareness training'
                  },
                  {
                    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
                    title: 'DPIAs',
                    desc: 'Data Protection Impact Assessments'
                  },
                ].map((measure, idx) => (
                  <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-xl text-center">
                    <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl mx-auto mb-3">
                      {measure.icon}
                    </div>
                    <h4 className="text-white font-bold mb-2 text-sm">{measure.title}</h4>
                    <p className="text-slate-500 text-xs">{measure.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Data Breach Notification</h2>
              <div className="p-8 bg-red-500/5 border border-red-500/20 rounded-2xl">
                <p className="text-slate-400 leading-relaxed">
                  In the event of a data breach that poses a risk to your rights and freedoms, we will notify you and the relevant supervisory authority within 72 hours as required by GDPR Article 33.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Supervisory Authority</h2>
              <div className="p-8 bg-slate-900/30 border border-white/5 rounded-2xl">
                <p className="text-slate-400 mb-6">
                  You have the right to lodge a complaint with your local data protection authority. For EU residents:
                </p>
                <div className="space-y-3 text-slate-300">
                  <div>
                    <span className="font-bold text-white">EU Lead Authority:</span>
                    <span className="ml-2">Irish Data Protection Commission</span>
                  </div>
                  <div>
                    <span className="font-bold text-white">Website:</span>
                    <a href="https://www.dataprotection.ie" className="text-indigo-400 hover:text-indigo-300 ml-2">www.dataprotection.ie</a>
                  </div>
                  <div>
                    <span className="font-bold text-white">Email:</span>
                    <span className="ml-2">info@dataprotection.ie</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">Updates to This Statement</h2>
              <p className="text-slate-400 leading-relaxed">
                We may update this GDPR Compliance Statement from time to time. We will notify you of significant changes via email or through our platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
