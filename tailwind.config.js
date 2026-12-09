/** @type {import('tailwindcss').Config} */
// All colors come from CSS variables defined in css/tailwind.css (light + .dark),
// so components never hardcode theme colors.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: ['./*.html', './js/**/*.js'],
  darkMode: 'class',
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' }, screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        primary: { DEFAULT: token('primary'), hover: token('primary-hover'), ink: token('primary-ink'), soft: token('primary-soft') },
        accent: token('accent'),
        oak: token('oak'),
        wa: { DEFAULT: token('wa'), hover: token('wa-hover') },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--c-shadow) / 0.06), 0 8px 24px -8px rgb(var(--c-shadow) / 0.18)',
        lift: '0 2px 4px rgb(var(--c-shadow) / 0.08), 0 24px 48px -16px rgb(var(--c-shadow) / 0.35)',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'none' } },
        'wa-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgb(var(--c-wa) / 0.45)' },
          '70%': { boxShadow: '0 0 0 16px rgb(var(--c-wa) / 0)' },
          '100%': { boxShadow: '0 0 0 0 rgb(var(--c-wa) / 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both',
        'wa-pulse': 'wa-pulse 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
