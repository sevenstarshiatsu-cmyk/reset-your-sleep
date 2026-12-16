import type { Config } from 'tailwindcss';

/**
 * Every colour resolves to a CSS variable in src/app/tokens.css. Each light
 * mode (day, dusk, night, red) redefines the same names, so components never
 * know which mode they are in.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--rys-canvas) / <alpha-value>)',
        surface: 'rgb(var(--rys-surface) / <alpha-value>)',
        ink: 'rgb(var(--rys-ink) / <alpha-value>)',
        muted: 'rgb(var(--rys-muted) / <alpha-value>)',
        gold: 'rgb(var(--rys-gold) / <alpha-value>)',
        ornament: 'rgb(var(--rys-ornament) / <alpha-value>)',
        line: 'rgb(var(--rys-line) / <alpha-value>)',
        deep: 'rgb(var(--rys-deep) / <alpha-value>)',
      },
      fontFamily: {
        sans: 'var(--rys-font-sans)',
        serif: 'var(--rys-font-serif)',
      },
      maxWidth: { prose: 'var(--rys-measure)' },
    },
  },
  plugins: [],
};

export default config;
