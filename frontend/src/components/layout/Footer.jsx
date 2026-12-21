const SOCIAL_LINKS = [
  { icon: 'fa-instagram', label: 'Instagram', href: '#home' },
  { icon: 'fa-youtube', label: 'YouTube', href: '#home' },
  { icon: 'fa-tiktok', label: 'TikTok', href: '#home' },
  { icon: 'fa-x-twitter', label: 'X', href: '#home' },
];

export default function Footer() {
  return (
    <footer className="border-t border-purple-200 dark:border-purple-500/20 bg-white/80 dark:bg-[#090310] py-12 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand */}
        <div className="flex items-center gap-2 font-display text-lg font-black tracking-wider text-slate-900 dark:text-white">
          <div className="w-7 h-7 rounded-md bg-purple-600 flex items-center justify-center text-white text-xs shadow-[0_0_10px_rgba(168,85,247,0.7)]">
            <i className="fa-solid fa-dumbbell"></i>
          </div>
          <span>
            DREAM <span className="text-purple-600 dark:text-purple-400">FITNESS</span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} DREAM FITNESS Performance Centers. All rights reserved. Built for relentless strength.
        </p>

        {/* Social Links */}
        <div className="flex items-center space-x-4 text-slate-500 dark:text-gray-400">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="w-8 h-8 rounded-full bg-purple-100 dark:bg-[#180829] border border-purple-300 dark:border-purple-500/20 hover:border-purple-500 dark:hover:border-purple-400 hover:text-purple-700 dark:hover:text-purple-300 flex items-center justify-center transition-all hover:scale-110"
            >
              <i className={`fa-brands ${item.icon} text-xs`}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
