import React from 'react';
import { SectionHeader } from './shared/SectionHeader';

export const PressPage: React.FC = () => {
  const coverage = [
    {
      outlet: 'TechCrunch',
      title: 'YourSRE raises $10M Series A to bring expert-led SRE to startups',
      date: 'January 15, 2026',
      url: '#',
      excerpt: 'The company plans to use the funding to expand its reasoning engine and grow its engineering team.'
    },
    {
      outlet: 'VentureBeat',
      title: 'How YourSRE is democratizing site reliability engineering',
      date: 'December 8, 2025',
      url: '#',
      excerpt: 'YourSRE is making enterprise-grade reliability accessible to startups of all sizes.'
    },
    {
      outlet: 'The New Stack',
      title: 'Reliability-driven infrastructure management comes of age',
      date: 'November 22, 2025',
      url: '#',
      excerpt: 'YourSRE demonstrates how intelligent systems can navigate complex infrastructure failures in real-time.'
    },
    {
      outlet: 'InfoWorld',
      title: 'The future of SRE is automated',
      date: 'October 30, 2025',
      url: '#',
      excerpt: 'YourSRE\'s remediation infrastructure reduces MTTR by 80% on average.'
    },
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            badge="Newsroom"
            title="LATEST UPDATES"
            subtitle="Catch up on the latest news, press releases, and media coverage about YourSRE."
          />

          {/* Recent Coverage ... remains similar but slightly cleaner ... */}
          <div className="mb-20">
            <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Recent Coverage</h2>
            <div className="space-y-6">
              {coverage.map((article, idx) => (
                <a
                  key={idx}
                  href={article.url}
                  className="block p-8 bg-slate-900/30 border border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-indigo-400 font-black text-sm uppercase tracking-widest">{article.outlet}</span>
                      <p className="text-slate-500 text-sm font-bold mt-1">{article.date}</p>
                    </div>
                    <svg className="w-6 h-6 text-slate-600 group-hover:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3 tracking-tight group-hover:text-indigo-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{article.excerpt}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Press Kit */}
          <div className="mb-20 p-12 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h2 className="text-3xl font-black text-white mb-6 text-center">Press Kit</h2>
            <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">
              Download our press kit including logos, screenshots, company information, and executive headshots.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  title: 'Brand Assets',
                  desc: 'Logos, colors, typography',
                  icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                },
                {
                  title: 'Screenshots',
                  desc: 'Product images & UI',
                  icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                },
                {
                  title: 'Company Info',
                  desc: 'Boilerplate & facts',
                  icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-black/20 border border-white/5 rounded-xl text-center">
                  <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mx-auto mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <a href="#" className="inline-block px-8 py-4 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform">
                Download Press Kit
              </a>
            </div>
          </div>

          {/* Company Facts */}
          <div className="mb-20">
            <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Company Facts</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Founded', value: '2024' },
                { label: 'Headquarters', value: 'San Francisco' },
                { label: 'Employees', value: '45+' },
                { label: 'Customers', value: '42+' },
                { label: 'Funding', value: '$10M Series A' },
                { label: 'Investors', value: 'Sequoia, a16z' },
                { label: 'Avg MTTR Reduction', value: '80%' },
                { label: 'Uptime SLA', value: '99.99%' },
              ].map((fact, idx) => (
                <div key={idx} className="p-6 bg-slate-900/30 border border-white/5 rounded-2xl text-center">
                  <div className="text-3xl font-black text-indigo-400 mb-2">{fact.value}</div>
                  <div className="text-slate-500 text-sm font-bold uppercase tracking-wider">{fact.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Boilerplate */}
          <div className="mb-20 p-10 bg-slate-900/30 border border-white/5 rounded-3xl">
            <h2 className="text-2xl font-black text-white mb-6 tracking-tight">About YourSRE</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              YourSRE is an Site Reliability Engineering platform built for scaling startups. Founded in 2024 by infrastructure engineers from Google, Netflix, and Stripe, YourSRE brings enterprise-grade reliability to teams of any size.
            </p>
            <p className="text-slate-400 leading-relaxed">
              The platform uses intelligent technology to identify infrastructure failures, provide remediation, and generate high-fidelity incident reports—all while protecting startup runway through cost optimization. YourSRE is backed by Sequoia, Andreessen Horowitz, and Y Combinator, and serves over 42 high-growth companies.
            </p>
          </div>

          {/* Media Contact */}
          <div className="p-12 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h2 className="text-3xl font-black text-white mb-8 text-center">Media Inquiries</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-2">Email</h3>
                <a href="mailto:press@yoursre.com" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  press@yoursre.com
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-2">Twitter</h3>
                <a href="https://twitter.com/yoursre" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  @YourSRE
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl mx-auto mb-4">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold mb-2">LinkedIn</h3>
                <a href="https://linkedin.com/company/yoursre" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  /company/yoursre
                </a>
              </div>
            </div>
            <p className="text-slate-400 text-center text-sm">
              We typically respond to media inquiries within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
