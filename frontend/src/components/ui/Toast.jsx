export default function Toast({ message, visible }) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 flex items-center gap-3 px-5 py-3 rounded-2xl bg-purple-900 border border-purple-400 text-white shadow-[0_0_25px_rgba(168,85,247,0.7)] text-sm ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <i className="fa-solid fa-circle-check text-green-400 text-lg"></i>
      <span>{message}</span>
    </div>
  );
}
