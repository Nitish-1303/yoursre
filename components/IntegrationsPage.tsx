import React from 'react';

export const IntegrationsPage: React.FC = () => {
  const integrations = [
    {
      category: 'Cloud Providers',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>,
      items: [
        { name: 'AWS', desc: 'EC2, ECS, EKS, RDS, Lambda, CloudWatch', status: 'Full Support' },
        { name: 'Google Cloud', desc: 'GCE, GKE, Cloud SQL, Cloud Functions', status: 'Full Support' },
        { name: 'Azure', desc: 'VMs, AKS, Azure SQL, Functions', status: 'Full Support' },
      ]
    },
    {
      category: 'Orchestration & Containers',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
      items: [
        { name: 'Kubernetes', desc: 'Native integration with custom CRDs', status: 'Full Support' },
        { name: 'Docker Swarm', desc: 'Full cluster management', status: 'Full Support' },
        { name: 'Nomad', desc: 'HashiCorp stack support', status: 'Full Support' },
        { name: 'ECS/Fargate', desc: 'AWS container services', status: 'Full Support' },
      ]
    },
    {
      category: 'Monitoring & Observability',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      items: [
        { name: 'Prometheus', desc: 'Metrics ingestion and alerting', status: 'Full Support' },
        { name: 'Grafana', desc: 'Dashboard integration', status: 'Full Support' },
        { name: 'Datadog', desc: 'Bidirectional sync', status: 'Full Support' },
        { name: 'New Relic', desc: 'APM integration', status: 'Full Support' },
        { name: 'Sentry', desc: 'Error tracking', status: 'Full Support' },
        { name: 'PagerDuty', desc: 'Incident management', status: 'Full Support' },
      ]
    },
    {
      category: 'Communication',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
      items: [
        { name: 'Slack', desc: 'Primary command interface with interactive buttons', status: 'Full Support' },
        { name: 'Microsoft Teams', desc: 'Enterprise chat integration', status: 'Full Support' },
        { name: 'Discord', desc: 'Community-focused deployments', status: 'Full Support' },
        { name: 'Email', desc: 'SMTP/SendGrid for reports', status: 'Full Support' },
      ]
    },
    {
      category: 'CI/CD & Version Control',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
      items: [
        { name: 'GitHub Actions', desc: 'Expert-led rollback capabilities', status: 'Full Support' },
        { name: 'GitLab CI', desc: 'Pipeline integration', status: 'Full Support' },
        { name: 'Jenkins', desc: 'Legacy CI/CD support', status: 'Full Support' },
        { name: 'CircleCI', desc: 'Build monitoring', status: 'Full Support' },
      ]
    },
    {
      category: 'Databases & Data Stores',
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>,
      items: [
        { name: 'PostgreSQL', desc: 'Connection pool management', status: 'Full Support' },
        { name: 'MySQL/MariaDB', desc: 'Query optimization', status: 'Full Support' },
        { name: 'MongoDB', desc: 'Replica set monitoring', status: 'Full Support' },
        { name: 'Redis', desc: 'Cache invalidation strategies', status: 'Full Support' },
        { name: 'Elasticsearch', desc: 'Index optimization', status: 'Full Support' },
      ]
    },
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <span className="hud-text mb-6 block">Ecosystem Connectivity</span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              INTEGRATIONS <span className="text-indigo-500">HUB</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed font-medium max-w-3xl mx-auto">
              YourSRE seamlessly connects with your existing infrastructure and tools.
              No rip-and-replace required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {integrations.map((section, idx) => (
              <div key={idx} className="p-10 bg-slate-900/30 border border-white/5 rounded-3xl hover:border-indigo-500/20 transition-all duration-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-2xl">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-black text-white tracking-tight">{section.category}</h2>
                </div>
                <div className="space-y-4">
                  {section.items.map((item, i) => (
                    <div key={i} className="p-4 bg-black/20 border border-white/5 rounded-xl hover:border-indigo-500/30 transition-all group">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{item.name}</h3>
                        <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black tracking-widest uppercase rounded">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-12 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl text-center">
            <h3 className="text-3xl font-black text-white mb-4">Need a Custom Integration?</h3>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              We build custom integrations for Scale and Enterprise customers.
              Typical turnaround: 2-4 weeks.
            </p>
            <a href="#contact" className="inline-block px-8 py-4 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform">
              Request Integration
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
