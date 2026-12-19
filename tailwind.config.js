/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0C',
        charcoal: '#141416',
        paper: '#FFFFFF',
        stone: '#F3F3F1',
        mist: '#E4E4E2',
        crimson: '#E61E32',
      },
      fontFamily: {
        display: ['Antonio', '"Arial Narrow"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
      },
    },
  },
  plugins: [],
};
