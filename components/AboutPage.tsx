import React from 'react';
import { SectionHeader } from './shared/SectionHeader';
import { ActionCard } from './shared/ActionCard';

export const AboutPage: React.FC = () => {
  const values = [
    {
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: 'Startup Native',
      description: 'We built this for teams of 5-50 engineers who need reliability without the overhead of a dedicated ops team.'
    },
    {
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
      title: 'Expert Intuition',
      description: 'Our platform uses high-fidelity reasoning to catch incidents before they impact your users.'
    },
    {
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: 'Economic Safety',
      description: 'Built-in guardrails that align your infrastructure spend with your burn rate and runway.'
    },
    {
      icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
      title: 'No Learning Curve',
      description: 'Up and running in 15 minutes. We integrate directly with your existing tools and workflows.'
    }
  ];

  const team = [
    {
      name: 'Yeluru Nitish',
      badge: 'Co-Founder & CEO',
      description: '.',
      icon: <img src="https://i.pravatar.cc/300?u=alex" alt="Alex Chen" className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all border-2 border-white/5" />
    },
    {
      name: 'Yeluru Harika',
      badge: 'Co-Founder & CFO',

      icon: <img src="https://i.pravatar.cc/300?u=sarah" alt="Sarah Martinez" className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all border-2 border-white/5" />
    }
  ];

  return (
    <section className="py-32 bg-[#020617] min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            align="left"
            badge="Our Story"
            title={<>ABOUT <span className="text-indigo-500">YOURSRE</span></>}
            subtitle="We're on a mission to bring enterprise-grade reliability to every startup that's building the next big thing."
          />

          {/* Mission & Story Combined */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
            <div className="p-10 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 border border-white/5 rounded-3xl">
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">The Mission</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Reliability shouldn't be a luxury reserved for tech giants. We believe every startup deserves a high-performance infrastructure without the complexity or cost of a traditional ops team.
              </p>
            </div>
            <div className="p-10 bg-slate-900/40 border border-white/5 rounded-3xl">
              <h2 className="text-3xl font-black text-white mb-6 tracking-tight">The Founders</h2>
              <p className="text-slate-400 leading-relaxed">
                Founded in 2024 by engineers from Google, Netflix, and Stripe, YourSRE was born out of a shared frustration: watching great startups struggle with infrastructure incidents that could have been prevented.
              </p>
            </div>
          </div>

          {/* Why Section */}
          <div className="mb-32">
            <h2 className="text-4xl font-black text-white mb-12 tracking-tight">Why YourSRE?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, idx) => (
                <ActionCard
                  key={idx}
                  title={v.title}
                  description={v.description}
                  icon={v.icon}
                  className="bg-slate-900/30"
                />
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-32">
            <h2 className="text-4xl font-black text-white mb-12 tracking-tight">Leadership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, idx) => (
                <ActionCard
                  key={idx}
                  title={member.name}
                  badge={member.badge}

                  className="bg-slate-900/30"
                >
                  <div className="w-20 h-20 mb-6">
                    {member.icon}
                  </div>
                </ActionCard>
              ))}
            </div>
          </div>


          <div className="mt-32 p-12 bg-indigo-500/5 border border-indigo-500/10 rounded-3xl flex flex-col items-center text-center">
            <h2 className="text-3xl font-black text-white mb-4">Want to Join Us?</h2>
            <p className="text-slate-400 mb-8 max-w-xl">
              We're always looking for brilliant infrastructure engineers who care about developer experience and reliability.
            </p>
            <a href="#careers" className="px-8 py-4 bg-indigo-500 text-white font-black rounded-xl hover:bg-indigo-600 transition-colors">
              View Openings
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
