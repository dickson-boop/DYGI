import type { Config } from 'tailwindcss';

/**
 * DYGI design tokens v2 — official brand guide (build-kit, 2 Dec 2026).
 *   Orange #FB8500 · Navy #023047/#033047 · Base #0B0B0C · Off-white #F4F1EA
 * Colours are RGB channel triplets in CSS vars so themes swap and Tailwind
 * opacity modifiers still work. Dark is the default; `html.light` flips it.
 */
const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--base) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        deep: 'rgb(var(--deep) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover) / <alpha-value>)',
          ink: 'rgb(var(--accent-ink) / <alpha-value>)',
        },
        on: {
          dark: 'rgb(var(--on-dark) / <alpha-value>)',
        },
        navy: 'rgb(var(--navy) / <alpha-value>)',
        cream: 'rgb(var(--cream) / <alpha-value>)',
        link: 'rgb(var(--link) / <alpha-value>)',
        sky: '#219EBC',
        teal: '#3CBDB4',
        gold: '#FFB703',
        coral: '#F96656',
        /* legacy aliases so existing components keep working */
        surface: 'rgb(var(--base) / <alpha-value>)',
        orange: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          dark: 'rgb(var(--accent-hover) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-anton)', 'Impact', 'sans-serif'],
        label: ['var(--font-tektur)', 'ui-monospace', 'monospace'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-26px) rotate(8deg)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(251,133,0,0.55)' },
          '50%': { boxShadow: '0 0 0 18px rgba(251,133,0,0)' },
        },
      },
      animation: {
        drift: 'drift 9s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        wave: 'marquee 14s linear infinite',
        pulseRing: 'pulseRing 2.4s ease-out infinite',
      },
      boxShadow: {
        card: '0 12px 32px rgba(0,0,0,0.45)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;


