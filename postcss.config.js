/** @type {import('postcss-load-config').Config} */
// tailwindcss auto-detects ./tailwind.config.js in the same folder (relative, works on any machine).
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
