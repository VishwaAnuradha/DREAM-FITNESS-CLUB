import { useState, useEffect } from 'react';
import { authApi, setAuthToken } from '../../services/api';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [role, setRole] = useState('admin'); // 'user' | 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !isLoading) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      setIsLoading(true);
      try {
        const data = await authApi.login(email, password);
        setAuthToken(data.token);
        onLoginSuccess({
          id: data.admin.id,
          name: data.admin.name,
          email: data.admin.email,
          role: 'admin',
        });
        setEmail('');
        setPassword('');
        onClose();
      } catch (err) {
        setError(err.message || 'Admin login failed');
      } finally {
        setIsLoading(false);
      }
      return;
    }

    onLoginSuccess({ role: 'user', email: email.trim() });
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && !isLoading) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`relative w-full max-w-md rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#1b092f] dark:to-[#0e0419] border border-purple-300 dark:border-purple-500/40 p-8 shadow-[0_0_60px_rgba(168,85,247,0.3)] transform transition-transform duration-300 ${
          isOpen ? 'scale-100' : 'scale-95'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-600/30 border border-purple-300 dark:border-purple-400/40 text-purple-600 dark:text-purple-300 text-xl flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <i className="fa-solid fa-right-to-bracket"></i>
          </div>
          <h3 className="font-display text-2xl font-black text-slate-900 dark:text-white">
            Sign In to Dream Fitness
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
            Select your role and enter your account credentials.
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-purple-100 dark:bg-[#10051e] border border-purple-300 dark:border-purple-500/30 mb-5">
          <button
            type="button"
            onClick={() => {
              setRole('user');
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              role === 'user'
                ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Member
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('admin');
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              role === 'admin'
                ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Admin
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-600 dark:text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={role === 'admin' ? 'admin@dreamfitness.com' : 'member@dreamfitness.com'}
              className="w-full bg-purple-50/70 dark:bg-[#110521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-purple-50/70 dark:bg-[#110521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
            />
          </div>

          {role === 'admin' && (
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-gray-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-2 rounded-xl border border-purple-200 dark:border-purple-500/20">
              <span>Admin: admin@dreamfitness.com / admin123</span>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@dreamfitness.com');
                  setPassword('admin123');
                  setError('');
                }}
                className="text-purple-700 dark:text-purple-300 font-bold hover:underline"
              >
                Auto-fill
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-neon-purple hover:scale-[1.02]"
          >
            {isLoading
              ? 'Signing In...'
              : `Login as ${role === 'admin' ? 'Admin' : 'Member'}`}
          </button>
        </form>
      </div>
    </div>
  );
}
