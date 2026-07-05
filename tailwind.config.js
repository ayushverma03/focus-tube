/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0d12',
        panel: '#111722',
        line: '#263142',
        mist: '#aab6c7',
        focus: '#42d3a5',
        amber: '#f5b642',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(66, 211, 165, 0.24), 0 18px 60px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
