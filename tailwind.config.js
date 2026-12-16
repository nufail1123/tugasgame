/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Quicksand', 'Segoe UI', 'system-ui', 'sans-serif']
      },
      colors: {
        school: {
          bg: 'rgb(var(--color-bg) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          'primary-strong': 'rgb(var(--color-primary-strong) / <alpha-value>)',
          secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
          'secondary-strong': 'rgb(var(--color-secondary-strong) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          yellow: 'rgb(var(--color-soft-yellow) / <alpha-value>)',
          pink: 'rgb(var(--color-soft-pink) / <alpha-value>)',
          lavender: 'rgb(var(--color-soft-lavender) / <alpha-value>)',
          ink: 'rgb(var(--color-text-primary) / <alpha-value>)',
          muted: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)'
        }
      },
      borderRadius: {
        card: '1.25rem',
        control: '0.875rem'
      }
    }
  },
  plugins: []
}
