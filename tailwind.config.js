/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        card: 'var(--color-card)',
        input: 'var(--color-input)',
        border: 'var(--color-border)',
        overlay: 'var(--color-overlay)',
        'ink-veil': 'var(--color-ink-veil)',
        accent: 'var(--color-accent)',
        'on-accent': 'var(--color-on-accent)',
        muted: 'var(--color-muted)',
        ink: {
          DEFAULT: 'var(--color-ink)',
          muted: 'var(--color-muted)',
        },
        'on-ink': 'var(--color-on-ink)',
        text: {
          primary: 'var(--color-ink)',
          secondary: 'var(--color-muted)',
          inverse: 'var(--color-on-ink)',
        },
        // Brand + accents. Available both flat (bg-lavender) and grouped
        // (bg-brand-sage) so classes read the same way the JS palette does.
        lavender: 'var(--color-lavender)',
        sage: 'var(--color-sage)',
        pink: 'var(--color-pink)',
        butter: 'var(--color-butter)',
        powder: 'var(--color-powder)',
        brand: {
          lavender: 'var(--color-lavender)',
          sage: 'var(--color-sage)',
          pink: 'var(--color-pink)',
          butter: 'var(--color-butter)',
          powder: 'var(--color-powder)',
        },
        semantic: {
          success: 'var(--color-success)',
          warning: 'var(--color-warning)',
          error: 'var(--color-error)',
          info: 'var(--color-info)',
        },
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
      },
      fontFamily: {
        display: ['Fraunces_600SemiBold'],
        'display-italic': ['Fraunces_600SemiBold_Italic'],
        'display-bold': ['Fraunces_700Bold'],
        sans: ['Nunito_400Regular'],
        'sans-medium': ['Nunito_500Medium'],
        'sans-semibold': ['Nunito_600SemiBold'],
        'sans-bold': ['Nunito_700Bold'],
        handwritten: ['Caveat_600SemiBold'],
        'handwritten-bold': ['Caveat_700Bold'],
      },
    },
  },
  plugins: [],
};
