/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Warm "Terracotta & Sand" palette. The legacy token names `navy` and
      // `gold` are kept for stability — they now hold terracotta + saffron hues.
      colors: {
        navy: { DEFAULT: '#b5533c', dark: '#8a3724', light: '#cf6f57' },
        gold: { DEFAULT: '#d4a23e', light: '#e8c26a' },
        offwhite: '#faf6f0',
        slate: '#f1e9df',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(181, 83, 60, 0.18)',
      },
    },
  },
  plugins: [],
}
