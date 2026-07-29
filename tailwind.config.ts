import type { Config } from 'tailwindcss';

// Every colour resolves through a CSS variable holding space-separated RGB
// channels, so `bg-surface/60` and friends still work while the whole palette
// can be swapped by toggling the `dark` class. Values live in globals.css.
const rgb = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const ramp = (prefix: string, withDefault = true) => {
  const scale = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const out: Record<string, string> = {};
  for (const step of scale) out[step] = rgb(`${prefix}-${step}`);
  if (withDefault) out.DEFAULT = rgb(`${prefix}-500`);
  return out;
};

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Page and panel surfaces.
        canvas: rgb('canvas'),
        surface: rgb('surface'),
        sand: rgb('sand'),

        // Deliberately-inverted blocks (footer, primary buttons, announcement
        // bar). These are NOT the ink ramp flipped — in dark mode they stay
        // dark rather than becoming a glaring light slab.
        invert: {
          DEFAULT: rgb('invert-bg'),
          fg: rgb('invert-fg'),
          accent: rgb('invert-accent'),
        },

        // Modal/drawer backdrops. Must stay dark in both themes — using the
        // ink ramp here would produce a white scrim in dark mode.
        scrim: rgb('scrim'),

        terracotta: { ...ramp('terracotta') },
        sage: { ...ramp('sage') },
        ink: { ...ramp('ink', false), DEFAULT: rgb('ink-900') },

        // Hairlines carry their own alpha, so no `/<alpha-value>` here.
        line: 'var(--color-line)',
        'line-strong': 'var(--color-line-strong)',
      },

      fontFamily: {
        display: ['var(--font-caprasimo)', 'Georgia', 'serif'],
        body: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
        display: ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        headline: ['clamp(1.75rem, 3.4vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        title: ['clamp(1.25rem, 2vw, 1.625rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },

      borderRadius: {
        card: '1.25rem',
        panel: '1.75rem',
        pill: '999px',
      },

      boxShadow: {
        card: 'var(--shadow-card)',
        lift: 'var(--shadow-lift)',
        panel: 'var(--shadow-panel)',
        header: 'var(--shadow-header)',
        glass: 'var(--shadow-glass)',
      },

      maxWidth: {
        prose: '68ch',
        shell: '84rem',
      },

      spacing: {
        header: '4.5rem',
      },

      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'sheet-up': { from: { transform: 'translateY(100%)' }, to: { transform: 'none' } },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'none' },
        },
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(16px) scale(0.96)' },
          to: { opacity: '1', transform: 'none' },
        },
        // Badge acknowledging an add-to-cart.
        pop: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        // Heart acknowledging a wishlist save.
        'heart-pop': {
          '0%': { transform: 'scale(1)' },
          '35%': { transform: 'scale(0.8)' },
          '70%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '100% 50%' },
          to: { backgroundPosition: '0 50%' },
        },
      },

      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'sheet-up': 'sheet-up 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
        'toast-in': 'toast-in 0.32s cubic-bezier(0.34, 1.56, 0.64, 1)',
        pop: 'pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'heart-pop': 'heart-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
        shimmer: 'shimmer 1.4s ease infinite',
      },
    },
  },
  plugins: [],
};

export default config;
