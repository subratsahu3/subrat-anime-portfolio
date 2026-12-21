/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"General Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#050508',
        obsidian: '#09090f',
        aizen: {
          deep: '#3b0764',
          mid: '#6d28d9',
          glow: '#a855f7',
          mist: '#c084fc',
        },
        ichigo: {
          deep: '#7f1d1d',
          crimson: '#dc2626',
          ember: '#f97316',
          cyan: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
}
