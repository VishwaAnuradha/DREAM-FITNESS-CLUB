import { useState } from 'react';

const CONTACT_DETAILS = [
  {
    icon: 'fa-location-dot',
    title: 'DREAM FITNESS Flagship HQ',
    detail: '742 Neon Boulevard, Metro Fitness District',
  },
  {
    icon: 'fa-phone',
    title: 'Toll Free Hotline',
    detail: '+1 (800) 555-DREAM (8482)',
  },
  {
    icon: 'fa-envelope',
    title: 'VIP Coaching Desk',
    detail: 'coaching@dreamfitness.com',
  },
];

export default function ContactSection({ onSubmitSuccess }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('hypertrophy');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSuccess('VIP Pass Request Confirmed! Our coaching team will text your pass.');
    setFullName('');
    setEmail('');
    setGoal('hypertrophy');
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl bg-gradient-to-r from-purple-100 via-white to-fuchsia-50 dark:from-[#21093c] dark:via-[#140626] dark:to-[#0d0418] border border-purple-200 dark:border-purple-500/30 p-8 sm:p-12 md:p-16 shadow-xl dark:shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-fuchsia-400/20 dark:bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Contact Left */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-bold tracking-widest text-purple-700 dark:text-purple-400 uppercase bg-white/80 dark:bg-purple-950/80 px-3.5 py-1 rounded-full border border-purple-300 dark:border-purple-500/30">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              READY TO IGNITE YOUR TRANSFORMATION?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed max-w-lg">
              Visit our flagship facility, tour our biometric training floors, or speak directly with our head coaches today.
            </p>

            <div className="space-y-4 pt-2">
              {CONTACT_DETAILS.map((item) => (
                <div key={item.title} className="flex items-center gap-4 text-sm text-slate-700 dark:text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-purple-950/80 border border-purple-300 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>
                  <div>
                    <div className="text-slate-900 dark:text-white font-bold">{item.title}</div>
                    <div className="text-xs text-slate-500 dark:text-gray-400">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Right: Form */}
          <div className="lg:col-span-6 bg-white/95 dark:bg-[#120521]/90 border border-purple-200 dark:border-purple-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl dark:shadow-2xl">
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">
              Claim Your 3-Day VIP Pass
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-6">
              Zero commitment. Experience unlimited equipment and coaching access.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alexander Stone"
                  className="w-full bg-purple-50/70 dark:bg-[#0d0418] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@domain.com"
                  className="w-full bg-purple-50/70 dark:bg-[#0d0418] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1.5">
                  Primary Fitness Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-purple-50/70 dark:bg-[#0d0418] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all"
                >
                  <option value="hypertrophy">Muscle Hypertrophy &amp; Bulking</option>
                  <option value="strength">Raw Power &amp; Strength Lifting</option>
                  <option value="fatloss">Fat Loss &amp; Metabolic Conditioning</option>
                  <option value="mobility">Athletic Performance &amp; Longevity</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-neon-purple hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Submit &amp; Activate Pass</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
