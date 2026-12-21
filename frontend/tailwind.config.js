/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gym: {
          bg: '#0d0714',
          surface: '#140a21',
          card: '#180c29',
          cardHover: '#211038',
          border: 'rgba(168, 85, 247, 0.22)',
          borderStrong: 'rgba(168, 85, 247, 0.55)',
          accent: '#a855f7',
          accentLight: '#c084fc',
          accentDark: '#7e22ce',
          neon: '#d946ef',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'neon-purple': '0 0 25px -3px rgba(168, 85, 247, 0.55), 0 0 10px -2px rgba(168, 85, 247, 0.35)',
        'neon-purple-lg': '0 0 45px -5px rgba(168, 85, 247, 0.65), 0 0 20px -3px rgba(217, 70, 239, 0.45)',
        'pill-nav': '0 12px 35px -8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(168, 85, 247, 0.2)',
      },
    },
  },
  plugins: [],
};
