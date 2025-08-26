/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'VT323', 'monospace'],
        'retro': ['VT323', 'monospace'],
      },
      colors: {
        'bg': 'var(--bg)',
        'bg-dark': 'var(--bg-dark)',
        'card': 'var(--card)',
        'card-dark': 'var(--card-dark)',
        'accent': 'var(--accent)',
        'accent2': 'var(--accent2)',
        'accent3': 'var(--accent3)',
        'ink': 'var(--ink)',
        'ink-dark': 'var(--ink-dark)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 1s ease-in-out 3',
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px var(--ink)',
        'pixel-dark': '4px 4px 0px 0px var(--ink-dark)',
        'pixel-pressed': '2px 2px 0px 0px var(--ink)',
        'pixel-pressed-dark': '2px 2px 0px 0px var(--ink-dark)',
      }
    },
  },
  plugins: [],
}