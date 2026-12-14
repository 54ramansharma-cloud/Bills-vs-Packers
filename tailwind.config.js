/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#070D19',
        navy: {
          950: '#0A1120',
          900: '#0F172A',
          800: '#16223B',
          700: '#1E2D4D',
        },
        turf: {
          950: '#0B241B',
          900: '#12382B',
          700: '#1D5C46',
          500: '#10B981',
          400: '#34D399',
        },
        bills: {
          blue: '#1D4ED8',
          red: '#B91C1C',
        },
        packers: {
          green: '#1B4332',
          gold: '#EAB308',
        },
      },
      fontFamily: {
        display: ['var(--font-barlow-condensed)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(2, 6, 23, 0.55)',
      },
    },
  },
  plugins: [],
};
