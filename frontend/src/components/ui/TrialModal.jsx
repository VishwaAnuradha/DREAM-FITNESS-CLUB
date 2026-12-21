import { useEffect, useState } from 'react';

export default function TrialModal({ isOpen, onClose, onSubmitSuccess }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState('Early Morning (6 AM - 9 AM)');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    onSubmitSuccess('Your 3-Day Free Trial has been registered! Check your phone.');
    setName('');
    setPhone('');
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`relative w-full max-w-lg rounded-3xl bg-white dark:bg-gradient-to-br dark:from-[#1b092f] dark:to-[#0e0419] border border-purple-300 dark:border-purple-500/40 p-8 shadow-[0_0_60px_rgba(168,85,247,0.3)] transform transition-transform duration-300 ${
          isOpen ? 'scale-100' : 'scale-95'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-600/30 border border-purple-300 dark:border-purple-400/40 text-purple-600 dark:text-purple-300 text-xl flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <i className="fa-solid fa-ticket"></i>
          </div>
          <h3 className="font-display text-2xl font-black text-slate-900 dark:text-white">
            Start Your 3-Day Free Trial
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
            Unlock full access to our strength floors, coaching staff, and locker amenities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jordan Hayes"
              className="w-full bg-purple-50/70 dark:bg-[#110521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(555) 000-1234"
              className="w-full bg-purple-50/70 dark:bg-[#110521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-1">
              Preferred Time of Training
            </label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full bg-purple-50/70 dark:bg-[#110521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none"
            >
              <option>Early Morning (6 AM - 9 AM)</option>
              <option>Midday Power Hour (11 AM - 2 PM)</option>
              <option>Evening Rush (5 PM - 8 PM)</option>
              <option>Night Owl (9 PM - 24/7)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-neon-purple hover:scale-[1.02]"
          >
            Confirm Free VIP Access
          </button>
        </form>
      </div>
    </div>
  );
}
