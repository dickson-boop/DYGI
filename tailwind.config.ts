import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--brand-ink)',
        accent: 'var(--brand-accent)',
        surface: 'var(--brand-surface)',
        muted: 'var(--brand-muted)',
      },
    },
  },
  plugins: [],
};

export default config;
