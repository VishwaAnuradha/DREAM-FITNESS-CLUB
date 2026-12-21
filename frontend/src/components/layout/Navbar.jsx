import { useState, useEffect } from 'react';

export default function Navbar({ isDark, onToggleTheme, onOpenTrial, user, onOpenLogin, onLogout, onOpenAdminDashboard }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl">
      <nav className="relative">
        <div
          className={`relative flex items-center justify-between px-5 sm:px-7 rounded-full glass-capsule transition-all duration-300 ${
            isScrolled ? 'py-2.5 border-purple-500/50 shadow-neon-purple' : 'py-3.5'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-display text-xl font-black tracking-wider text-slate-900 dark:text-white"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center text-white text-sm shadow-[0_0_15px_rgba(168,85,247,0.7)] group-hover:scale-105 transition-transform">
              <i className="fa-solid fa-dumbbell"></i>
            </div>
            <span className="tracking-widest">
              DREAM{' '}
              <span className="text-purple-600 dark:text-purple-400 group-hover:text-fuchsia-500 dark:group-hover:text-fuchsia-400 transition-colors">
                FITNESS
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-7 text-xs font-semibold tracking-wider uppercase">
            <a
              href="#home"
              className="text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-purple-500 dark:after:bg-purple-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              HOME
            </a>
            <a
              href="#about"
              className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-purple-500 dark:after:bg-purple-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              ABOUT
            </a>
            <a
              href="#products"
              className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-purple-500 dark:after:bg-purple-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              PRODUCTS
            </a>
            <a
              href="#bmi"
              className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-1.5 py-1"
            >
              BMI
              <span className="text-[10px] bg-purple-500/15 dark:bg-purple-500/25 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 font-bold">
                CALC
              </span>
            </a>
            <a
              href="#contact"
              className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-purple-500 dark:after:bg-purple-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              CONTACT
            </a>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center space-x-2.5 sm:space-x-3">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="group w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/70 hover:bg-purple-200 dark:hover:bg-purple-600/30 border border-purple-400/50 dark:border-purple-500/40 flex items-center justify-center text-purple-700 dark:text-purple-300 transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(168,85,247,0.45)]"
            >
              {isDark ? (
                <svg
                  className="w-4 h-4 text-amber-300 transition-transform duration-300 group-hover:rotate-45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 text-purple-700 transition-transform duration-300 group-hover:-rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <a
              href="tel:+18005558482"
              title="Call Dream Fitness Hotline"
              className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/70 hover:bg-purple-200 dark:hover:bg-purple-600/30 border border-purple-400/50 dark:border-purple-500/40 flex items-center justify-center text-purple-700 dark:text-purple-300 transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]"
            >
              <i className="fa-solid fa-phone text-xs"></i>
            </a>

            <button
              type="button"
              onClick={onOpenTrial}
              title="Claim Free Day Pass"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_18px_rgba(168,85,247,0.4)] hover:shadow-neon-purple hover:scale-105"
            >
              <i className="fa-solid fa-bolt text-yellow-300"></i>
              <span>Free Pass</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="md:hidden w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-950/70 border border-purple-400/50 dark:border-purple-500/40 flex items-center justify-center text-purple-700 dark:text-purple-300 focus:outline-none"
            >
              <i
                className={`fa-solid ${
                  isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'
                } text-sm`}
              ></i>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl bg-white/95 dark:bg-[#160829]/95 border border-purple-300 dark:border-purple-500/30 backdrop-blur-2xl shadow-2xl flex flex-col space-y-3 text-center">
            <a
              href="#home"
              onClick={closeMobileMenu}
              className="text-sm font-semibold tracking-wider text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 py-1.5 border-b border-purple-200 dark:border-purple-500/15"
            >
              HOME
            </a>
            <a
              href="#about"
              onClick={closeMobileMenu}
              className="text-sm font-semibold tracking-wider text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 py-1.5 border-b border-purple-200 dark:border-purple-500/15"
            >
              ABOUT
            </a>
            <a
              href="#products"
              onClick={closeMobileMenu}
              className="text-sm font-semibold tracking-wider text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 py-1.5 border-b border-purple-200 dark:border-purple-500/15"
            >
              PRODUCTS
            </a>
            <a
              href="#bmi"
              onClick={closeMobileMenu}
              className="text-sm font-semibold tracking-wider text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 py-1.5 border-b border-purple-200 dark:border-purple-500/15 flex items-center justify-center gap-2"
            >
              BMI CALCULATOR
              <span className="text-[10px] bg-purple-100 dark:bg-purple-500/30 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full">
                REALTIME
              </span>
            </a>
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="text-sm font-semibold tracking-wider text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 py-1.5"
            >
              CONTACT
            </a>
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                onOpenTrial();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white text-xs font-bold uppercase tracking-wider mt-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              <i className="fa-solid fa-bolt text-yellow-300 mr-1.5"></i>
              Claim Free Day Pass
            </button>
            {user?.role === 'admin' && (
              <button
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  onOpenAdminDashboard();
                }}
                className="w-full py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold uppercase tracking-wider"
              >
                <i className="fa-solid fa-gauge-high mr-1.5"></i>
                Admin Dashboard
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                user ? onLogout() : onOpenLogin();
              }}
              className="w-full py-2.5 rounded-xl bg-purple-100 dark:bg-purple-950/80 border border-purple-400/50 dark:border-purple-500/40 text-purple-800 dark:text-purple-200 text-xs font-bold uppercase tracking-wider"
            >
              <i className={`fa-solid ${user ? 'fa-right-from-bracket' : 'fa-user'} mr-1.5`}></i>
              {user ? `Logout (${user.role})` : 'Login'}
            </button>
          </div>
        )}
      </nav>
    </header>

    {/* Top-Right Corner Fixed Login / Logout Button */}
    <div className="fixed top-6 right-5 sm:right-8 z-50 hidden lg:flex items-center gap-2">
      {user?.role === 'admin' && (
        <button
          type="button"
          onClick={onOpenAdminDashboard}
          title="Open Admin Dashboard"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 shadow-neon-purple"
        >
          <i className="fa-solid fa-gauge-high text-[11px]"></i>
          <span>Dashboard</span>
        </button>
      )}
      {user ? (
        <button
          type="button"
          onClick={onLogout}
          title={`Logged in as ${user.role.toUpperCase()} (${user.email}) — Click to Logout`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-capsule border border-emerald-400/50 hover:border-rose-400 text-emerald-700 dark:text-emerald-300 hover:text-rose-600 dark:hover:text-rose-300 text-xs font-bold uppercase tracking-wider transition-all hover:scale-105"
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>{user.role === 'admin' ? 'Logout' : 'Logout'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onOpenLogin}
          title="Login"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-capsule border border-purple-400/60 dark:border-purple-500/50 text-purple-700 dark:text-purple-200 hover:text-purple-900 dark:hover:text-white text-xs font-bold uppercase tracking-wider transition-all hover:scale-105 hover:shadow-neon-purple"
        >
          <i className="fa-solid fa-user text-[11px]"></i>
          <span>Login</span>
        </button>
      )}
    </div>
    </>
  );
}
