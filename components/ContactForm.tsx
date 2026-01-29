import React, { useState } from 'react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-40 bg-[#020617] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2 reveal-anim">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
              Ready to scale <br /><span className="text-indigo-500 underline decoration-indigo-500/30">without</span> the stress?
            </h2>
            <p className="text-slate-400 text-xl mb-12 leading-relaxed font-medium">
              We're currently onboarding a select number of teams each month to ensure every partner gets deep, hands-on engineering support.
            </p>

            <div className="space-y-10">
              {[
                { label: "SLA Guarantee", val: "99.99%" },
                { label: "Onboarding", val: "< 15m" },
                { label: "Stability Increase", val: "85%" }
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-6">
                  <div className="text-4xl font-black text-white mono w-32">{stat.val}</div>
                  <div className="h-8 w-[1px] bg-slate-800"></div>
                  <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full reveal-anim" style={{ animationDelay: '0.2s' }}>
            <div className="p-1 rounded-[3rem] bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/20">
              <div className="p-10 md:p-14 bg-slate-900/90 backdrop-blur-xl rounded-[2.8rem] shadow-2xl relative overflow-hidden">
                {status === 'success' ? (
                  <div className="text-center py-16 animate-float">
                    <div className="w-24 h-24 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(99,102,241,0.2)]">
                      <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Success!</h3>
                    <p className="text-slate-400 text-lg font-medium">One of our engineers will reach out to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-6 py-4 bg-black/50 border border-white/5 rounded-2xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 font-medium"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-6 py-4 bg-black/50 border border-white/5 rounded-2xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 font-medium"
                          placeholder="you@company.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Cloud Infrastructure</label>
                      <input
                        required
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-6 py-4 bg-black/50 border border-white/5 rounded-2xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 font-medium"
                        placeholder="e.g. AWS, GCP, Azure"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">How can we help?</label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-6 py-4 bg-black/50 border border-white/5 rounded-2xl text-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-300 resize-none font-medium"
                        placeholder="Tell us about your infrastructure goals."
                      />
                    </div>
                    <button
                      disabled={status === 'submitting'}
                      type="submit"
                      className="w-full py-5 px-6 bg-white text-black font-black text-lg rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-white/5 disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {status === 'submitting' ? (
                        <>
                          <svg className="animate-spin h-6 w-6 text-black" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-10" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : 'Get in Touch'}
                    </button>
                    <div className="flex justify-center items-center gap-2 opacity-30">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" /></svg>
                      <span className="text-[10px] font-bold tracking-widest uppercase">Your data is safe with us</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
