/** @type {import('tailwindcss').Config} */
// AGX palette is wired to CSS variables (see src/index.css) so light/dark themes
// swap at runtime while Tailwind opacity modifiers (bg-agx-blue/15) keep working.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { cairo: ['Cairo', 'sans-serif'] },
      colors: {
        agx: {
          darkest: 'rgb(var(--agx-darkest) / <alpha-value>)',
          dark: 'rgb(var(--agx-dark) / <alpha-value>)',
          card: 'rgb(var(--agx-card) / <alpha-value>)',
          border: 'rgb(var(--agx-border) / <alpha-value>)',
          blue: 'rgb(var(--agx-blue) / <alpha-value>)',
          bright: 'rgb(var(--agx-bright) / <alpha-value>)',
          silver: 'rgb(var(--agx-silver) / <alpha-value>)',
          light: 'rgb(var(--agx-light) / <alpha-value>)',
          fg: 'rgb(var(--agx-fg) / <alpha-value>)',
          sub: 'rgb(var(--agx-sub) / <alpha-value>)',
          onbrand: '#ffffff',
        },
      },
    },
  },
  plugins: [],
}
