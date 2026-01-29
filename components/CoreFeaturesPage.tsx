import React from 'react';
import { SectionHeader } from './shared/SectionHeader';
import { ActionCard } from './shared/ActionCard';

export const CoreFeaturesPage: React.FC = () => {
  const features = [
    {
      title: 'Deep System Intuition',
      badge: 'Reasoning Engine',
      description: "We don't just alert on spikes; we understand them. Our reasoning engine traces metrics across your entire service mesh to find the root cause before your first customer reports an issue.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      requirements: [
        'Automated Root Cause Analysis',
        'Predictive Failure Detection',
        'Service Mesh Topology Mapping',
        'Context-Aware Anomaly Detection'
      ]
    },
    {
      title: 'Reliability Ops',
      badge: 'Automated Remediation',
      description: "Precision-led scaling and failover strategies that execute in seconds. Whether it's a cache flush or a traffic reroute, YourSRE handles the tactical heavy lifting while you stay focused on shipping.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      requirements: [
        'Dynamic Cluster Auto-Scaling',
        'Intelligent Cache Management',
        'Automatic Traffic Rerouting',
        'Instant Deployment Rollbacks'
      ]
    },
    {
      title: 'Human-Grade Postmortems',
      badge: 'Incident Reporting',
      description: "Incident reports that actually make sense. We generate high-fidelity timelines and business-impact summaries in seconds, including preventative policy recommendations for your team.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      requirements: [
        'Microsecond-Accurate Timelines',
        'Cross-Service Blast Radius Analysis',
        'Automated Preventative Policies',
        'Board-Ready Stakeholder Summaries'
      ]
    },
    {
      title: 'Economic Guardrails',
      badge: 'Cost Control',
      description: "Keep your infrastructure spend aligned with your business runway. We optimize resource allocation and pause non-critical workloads automatically to protect your burn rate.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      requirements: [
        'Real-time Runway Monitoring',
        'Idle Resource Remediation',
        'Smart Workload Scheduling',
        'Unit-Economics Cost Attribution'
      ]
    }
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            align="left"
            badge="Product Capabilities"
            title={<>CORE <span className="text-indigo-500">FEATURES</span></>}
            subtitle="Everything you need to run high-performance infrastructure without a traditional ops team."
          />

          <div className="space-y-12">
            {features.map((feature, idx) => (
              <ActionCard
                key={idx}
                title={feature.title}
                badge={feature.badge}
                description={feature.description}
                icon={feature.icon}
                requirements={feature.requirements}
                className="bg-slate-900/40 p-12"
              />
            ))}
          </div>

          <div className="mt-20 p-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-slate-500 font-medium">Ready to see these features in action?</p>
            <a href="#contact" className="px-8 py-4 bg-white text-black font-black rounded-xl hover:scale-105 transition-transform">
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
