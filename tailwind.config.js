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
          bg: 'var(--color-bg)',
          surface: 'var(--color-surface)',
          primary: 'var(--color-primary)',
          'primary-strong': 'var(--color-primary-strong)',
          secondary: 'var(--color-secondary)',
          'secondary-strong': 'var(--color-secondary-strong)',
          accent: 'var(--color-accent)',
          yellow: 'var(--color-soft-yellow)',
          pink: 'var(--color-soft-pink)',
          ink: 'var(--color-text-primary)',
          muted: 'var(--color-text-secondary)',
          border: 'var(--color-border)'
        }
      },
      borderRadius: {
        card: '1rem',
        control: '0.75rem'
      }
    }
  },
  plugins: []
}
