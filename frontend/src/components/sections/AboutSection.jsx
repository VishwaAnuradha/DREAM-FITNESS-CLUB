const FEATURES = [
  {
    icon: 'fa-brain',
    title: 'Biomechanic Analysis',
    description:
      'Every member undergoes dynamic movement screening to diagnose mobility restrictions, optimize bar path, and prevent sports injuries.',
    bullets: ['Video form breakdown', 'Joint range assessments', 'Customized injury prehab'],
    featured: false,
  },
  {
    icon: 'fa-chart-column',
    title: 'Hypertrophy & Strength',
    description:
      'Periodized training cycles designed for progressive overload. Log every repetition, RPE, and velocity through our proprietary app.',
    bullets: ['RPE-based load scaling', 'Hypertrophy volume targets', 'Deload & recovery planning'],
    featured: true,
    badge: 'Core Method',
  },
  {
    icon: 'fa-dna',
    title: 'Metabolic Fueling',
    description:
      'Diet is 70% of the game. Our sports nutritionists calibrate your calories, macronutrient balance, and supplementation for peak performance.',
    bullets: ['Custom macro prescriptions', 'Workout nutrient timing', 'Weekly body fat monitoring'],
    featured: false,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <span className="inline-block text-xs font-bold tracking-widest text-purple-700 dark:text-purple-400 uppercase bg-purple-100 dark:bg-purple-950/60 px-3.5 py-1 rounded-full border border-purple-300 dark:border-purple-500/30">
          The Dream Fitness Difference
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
          BUILT FOR ATHLETES WHO DEMAND MORE
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          We combine cutting-edge biomechanics with elite human coaching to guarantee measurable strength, hypertrophy, and body composition changes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className={`group relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
              feature.featured
                ? 'bg-gradient-to-b from-purple-50 to-white dark:from-[#250d44] dark:to-[#140625] border-2 border-purple-500/60 dark:border-purple-500/50 shadow-neon-purple hover:border-fuchsia-400'
                : 'bg-white/90 dark:bg-gradient-to-b dark:from-[#180a2b] dark:to-[#10051e] border border-purple-200 dark:border-purple-500/25 hover:border-purple-400 hover:shadow-[0_15px_35px_rgba(168,85,247,0.18)]'
            }`}
          >
            {feature.featured && (
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-[0_0_15px_rgba(168,85,247,0.6)]">
                {feature.badge}
              </div>
            )}

            <div
              className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-2xl transition-all mb-6 ${
                feature.featured
                  ? 'bg-fuchsia-100 dark:bg-fuchsia-600/25 border-fuchsia-300 dark:border-fuchsia-400/40 text-fuchsia-600 dark:text-fuchsia-300 group-hover:bg-fuchsia-600 group-hover:text-white shadow-[0_0_20px_rgba(217,70,239,0.25)]'
                  : 'bg-purple-100 dark:bg-purple-600/20 border-purple-300 dark:border-purple-400/30 text-purple-600 dark:text-purple-300 group-hover:bg-purple-600 group-hover:text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]'
              }`}
            >
              <i className={`fa-solid ${feature.icon}`}></i>
            </div>

            <h3
              className={`font-display text-xl font-bold text-slate-900 dark:text-white transition-colors ${
                feature.featured ? 'group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-300' : 'group-hover:text-purple-600 dark:group-hover:text-purple-300'
              }`}
            >
              {feature.title}
            </h3>

            <p className={`text-sm mt-3 leading-relaxed ${feature.featured ? 'text-slate-700 dark:text-gray-300' : 'text-slate-600 dark:text-gray-400'}`}>
              {feature.description}
            </p>

            <ul className="mt-6 space-y-2.5 text-xs text-slate-700 dark:text-gray-300">
              {feature.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <i
                    className={`fa-solid fa-circle-check ${
                      feature.featured ? 'text-fuchsia-500 dark:text-fuchsia-400' : 'text-purple-600 dark:text-purple-400'
                    }`}
                  ></i>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
