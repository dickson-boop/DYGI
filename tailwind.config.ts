import type { Config } from 'tailwindcss';

/**
 * Tokens mirror app/globals.css (brand palette from the audit P2 spec).
 * Hex values are used here rather than CSS vars so opacity modifiers
 * (e.g. bg-line/50) work correctly.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#073B4C',
        orange: { DEFAULT: '#F28C28', dark: '#B45309' },
        accent: { DEFAULT: '#F28C28', dark: '#B45309' },
        ink: '#073B4C',
        surface: '#FFFFFF',
        muted: '#4A5A66',
        line: '#E1E7EF',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(7,59,76,0.06), 0 6px 16px rgba(7,59,76,0.08)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
