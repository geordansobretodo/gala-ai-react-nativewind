/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#13357B',
        surface: '#F8FAFC',
        'auth-surface': '#EFF6FF',
        ink: '#0F172A',
      },
    },
  },
  plugins: [],
};
