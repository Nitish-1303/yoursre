import React from 'react';
import { SectionHeader } from './shared/SectionHeader';
import { ActionCard } from './shared/ActionCard';

export const CareersPage: React.FC = () => {
  const openings = [
    {
      title: 'Senior Backend Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: "You'll be designing and scaling the core systems that keep our customers' businesses running. We use Go and Python, but we care more about your systems thinking than your choice of syntax.",
      requirements: ['5+ years backend experience', 'Go or Python expertise', 'Experience with distributed systems', 'Cloud infrastructure knowledge']
    },
    {
      title: 'ML Engineer (Reasoning Systems)',
      department: 'Expert Systems',
      location: 'Remote / Hybrid',
      type: 'Full-time',
      description: "Help us build reasoning engines that don't just find anomalies, but understand they exist. We're moving beyond simple threshold alerts into deep infrastructure intuition.",
      requirements: ['3+ years ML experience', 'Experience with LLM fine-tuning', 'Python/PyTorch', 'Production ML background']
    },
    {
      title: 'SRE / Infrastructure Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      description: "Own the reliability of our customers. You'll build the tools that ensure 99.99% uptime is the floor, not the ceiling. We're big on automation and even bigger on simplicity.",
      requirements: ['4+ years in SRE/DevOps rolls', 'Kubernetes expertise', 'Infrastructure as Code (Terraform)', 'Incident management experience']
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'Remote / London / SF',
      type: 'Full-time',
      description: 'Infrastructure doesn\'t have to be ugly. Help us build interfaces that make complex cloud topologies feel simple and intuitive for technical teams.',
      requirements: ['3+ years product design', 'Portfolio of technical B2B work', 'Systems thinking', 'Figma mastery']
    },
    {
      title: 'Developer Relations Manager',
      department: 'Growth',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build the community we wish we had. Create high-signal technical content, speak at conferences, and help developers solve real problems with YourSRE.',
      requirements: ['Technical writing background', 'Public speaking experience', 'SRE/DevOps context', 'Community building']
    }
  ];

  const benefits = [
    {
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: 'Serious Equity',
      desc: 'Significant early-stage ownership for every hire.'
    },
    {
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
      title: 'Work Anywhere',
      desc: 'We are a distributed team by design, not by accident.'
    },
    {
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
      title: 'Human Benefits',
      desc: 'Global medical, dental, and wellness coverage.'
    },
    {
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
      title: 'Unlimited Focus',
      desc: 'Flexible hours and unlimited PTO. We measure impact, not hours.'
    }
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            badge="Join Our Team"
            title={<>WE'RE <span className="text-indigo-500">HIRING</span></>}
            subtitle="We're building the infrastructure layer for the next generation of startups. Join us in making the cloud more reliable for everyone."
          />

          {/* Benefits Grid */}
          <div className="mb-20 p-12 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/20 rounded-3xl">
            <h2 className="text-3xl font-black text-white mb-8 text-center">Built for Humans</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="text-center p-6 bg-black/20 border border-white/5 rounded-2xl hover:border-indigo-500/30 transition-all">
                  <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl mx-auto mb-3">
                    {benefit.icon}
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2">{benefit.title}</h3>
                  <p className="text-slate-500 text-xs">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Jobs List */}
          <div className="mb-20">
            <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Open Roles</h2>
            <div className="space-y-6">
              {openings.map((job, idx) => (
                <ActionCard
                  key={idx}
                  title={job.title}
                  description={job.description}
                  badge={job.department}
                  tags={[job.location, job.type]}
                  requirements={job.requirements}
                  actionLabel="Apply Now"
                  onAction={() => window.location.hash = '#contact'}
                />
              ))}
            </div>
          </div>

          <div className="p-12 bg-slate-900/30 border border-white/5 rounded-3xl text-center">
            <h2 className="text-3xl font-black text-white mb-4">Don't see your role?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              We're always looking for talented engineers and creative thinkers. If you're passionate about reliability and infrastructure, say hello.
            </p>
            <a href="mailto:careers@yoursre.com" className="inline-block px-8 py-4 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform">
              careers@yoursre.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
