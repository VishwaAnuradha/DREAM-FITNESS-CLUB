const STATS = [
  { icon: 'fa-users', color: 'text-purple-600 dark:text-purple-400', value: '500+', valueClass: 'text-slate-900 dark:text-white', label: 'Active Members' },
  { icon: 'fa-medal', color: 'text-fuchsia-600 dark:text-fuchsia-400', value: '15+', valueClass: 'text-purple-600 dark:text-purple-400', label: 'Pro Coaches' },
  { icon: 'fa-chart-line', color: 'text-purple-600 dark:text-purple-400', value: '99%', valueClass: 'text-slate-900 dark:text-white', label: 'Success Rate' },
  { icon: 'fa-clock', color: 'text-amber-500 dark:text-yellow-400', value: '24/7', valueClass: 'text-purple-700 dark:text-purple-300', label: 'Elite Access' },
];

const HIGHLIGHTS = [
  {
    icon: 'fa-weight-hanging',
    iconBg: 'bg-purple-100 dark:bg-purple-900/40 border-purple-300 dark:border-purple-500/40 text-purple-600 dark:text-purple-300',
    title: 'Olympic & Power Lifting',
    desc: 'Eleiko calibrated plates, competition benches, and custom deadlift platforms.',
  },
  {
    icon: 'fa-heart-pulse',
    iconBg: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 border-fuchsia-300 dark:border-fuchsia-500/40 text-fuchsia-600 dark:text-fuchsia-300',
    title: 'Metabolic HIIT Zone',
    desc: 'Curved treadmills, Rogue echo bikes, ski ergs, and biometric heart tracking.',
  },
  {
    icon: 'fa-apple-whole',
    iconBg: 'bg-purple-100 dark:bg-purple-900/40 border-purple-300 dark:border-purple-500/40 text-purple-600 dark:text-purple-300',
    title: 'Macro & Nutrition Lab',
    desc: 'Personalized macro meal plans and certified sports nutritionists in house.',
  },
];

export default function HeroSection({ onOpenTrial }) {
  return (
    <section
      id="home"
      className="relative pt-36 sm:pt-44 pb-20 md:pt-48 md:pb-28 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center text-center"
    >
      {/* Top Glowing Pill Badge */}
      <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-purple-100/80 dark:bg-purple-950/70 border border-purple-300 dark:border-purple-500/40 text-xs font-bold tracking-wider uppercase text-purple-700 dark:text-purple-300 mb-8 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500"></span>
        </span>
        ELITE HIGH-PERFORMANCE TRAINING FACILITY
      </div>

      {/* High-Impact Headline */}
      <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white max-w-5xl leading-[1.08] uppercase">
        FORGE YOUR <br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-700 dark:from-purple-400 dark:via-fuchsia-300 dark:to-purple-500 bg-clip-text text-transparent neon-text-glow">
          ULTIMATE PHYSIQUE
        </span>
      </h1>

      {/* Subheadline */}
      <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl leading-relaxed font-normal">
        Train smarter, build strength, and achieve your fitness goals with expert coaching, science-based workout programs, and personalized nutrition guidance. Push your limits, stay consistent, and unlock your full potential at Dream Fitness Club.
      </p>

      {/* Dual Action Buttons */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5 w-full max-w-md sm:max-w-none">
        <button
          type="button"
          onClick={onOpenTrial}
          className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-purple-600 via-purple-500 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold text-sm tracking-wide transition-all shadow-neon-purple hover:shadow-neon-purple-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2.5"
        >
          <i className="fa-solid fa-fire text-yellow-300"></i>
          <span>Start Free Trial</span>
        </button>

        <a
          href="#bmi"
          className="w-full sm:w-auto px-9 py-4 rounded-full bg-white/80 dark:bg-[#180a2c]/80 hover:bg-purple-50 dark:hover:bg-[#251044] border-2 border-purple-400/50 dark:border-purple-500/40 hover:border-purple-600 dark:hover:border-purple-400 text-purple-800 dark:text-purple-200 hover:text-purple-950 dark:hover:text-white font-bold text-sm tracking-wide transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group backdrop-blur-md"
        >
          <span>Calculate BMI</span>
          <i className="fa-solid fa-arrow-right text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition-transform"></i>
        </a>
      </div>

      {/* Stat Badges Row */}
      <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-2xl bg-white/85 dark:bg-gradient-to-b dark:from-[#1b0a2e]/90 dark:to-[#10061d]/90 border border-purple-200 dark:border-purple-500/25 backdrop-blur-md hover:border-purple-400 dark:hover:border-purple-500/50 transition-all hover:-translate-y-1 shadow-sm dark:shadow-none"
          >
            <div className={`flex items-center justify-center gap-2 ${stat.color} text-sm mb-1.5`}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <div className={`font-display text-3xl sm:text-4xl font-extrabold ${stat.valueClass} tracking-tight`}>
              {stat.value}
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-gray-400 font-semibold uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Facility Highlights */}
      <div className="mt-14 w-full max-w-5xl rounded-3xl p-1 bg-gradient-to-r from-purple-400/40 via-fuchsia-400/40 to-purple-400/40 dark:from-purple-600/30 dark:via-fuchsia-500/40 dark:to-purple-600/30 shadow-xl dark:shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
        <div className="relative rounded-[22px] bg-white/95 dark:bg-[#120620] overflow-hidden p-6 sm:p-10 border border-purple-200/70 dark:border-purple-500/20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center text-lg shrink-0 ${item.iconBg}`}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">{item.title}</h2>
                  <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
