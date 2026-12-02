/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0f0d0b', 900: '#171411', 850: '#1d1915', 800: '#25201b', 700: '#332c25', 600: '#463d33' },
        paper: { DEFAULT: '#f6f1e7', dim: '#c9c0b1', mute: '#968c7d' },
        cream: { DEFAULT: '#f6f1e7', 2: '#eee6d6', 3: '#e4d9c4' },
        line: { DEFAULT: '#e3d9c7', strong: '#cbbda5' },
        mustard: { DEFAULT: '#e3a21a', light: '#f0b93f', dark: '#b97f0b' },
        brasa: { DEFAULT: '#5e1b0f', light: '#7a2a18' },
        whats: '#1fae55',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Archivo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,13,11,.06), 0 12px 32px -18px rgba(15,13,11,.35)',
        lift: '0 2px 4px rgba(15,13,11,.06), 0 28px 50px -24px rgba(15,13,11,.45)',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(.16,1,.3,1)',
        curtain: 'cubic-bezier(.77,0,.18,1)',
      },
    },
  },
  plugins: [],
};
