import type { Config } from 'tailwindcss';

// Design tokens lifted directly from the "Organic" direction of the
// Otteez Collections prototype — not a generic default palette.
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f5ead8',
        surface: '#fff8ec',
        ink: '#201e1d',
        terracotta: {
          DEFAULT: '#c67139',
          dark: '#8a4a25',
          darker: '#8a5a35',
        },
        sage: '#7a8a5e',
        line: 'rgba(32,30,29,0.16)',
        muted: 'rgba(32,30,29,0.55)',
      },
      fontFamily: {
        display: ['var(--font-caprasimo)', 'serif'],
        body: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        pill: '999px',
      },
      maxWidth: {
        app: '480px',
      },
    },
  },
  plugins: [],
};

export default config;
