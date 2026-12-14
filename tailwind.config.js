/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        skybg: '#F2F8FF',
        navy: {
          950: '#071738',
          900: '#0B2252',
          800: '#123375',
          700: '#1D4ED8',
        },
        crimson: {
          700: '#B91C1C',
          600: '#DC2626',
          500: '#EF4444',
          100: '#FEE2E2',
          50: '#FEF2F2',
        },
        skylight: {
          600: '#0284C7',
          500: '#0EA5E9',
          400: '#38BDF8',
          200: '#BAE6FD',
          100: '#E0F2FE',
          50: '#F0F9FF',
        },
      },
      fontFamily: {
        display: ['var(--font-barlow-condensed)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        card: '0 8px 26px -10px rgba(15, 41, 92, 0.14)',
        hero: '0 18px 40px -16px rgba(11, 34, 82, 0.25)',
      },
    },
  },
  plugins: [],
};
