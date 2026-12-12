/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // The approved palette only. The values live in src/styles.css.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      primary: 'var(--primary)',
      sidebar: 'var(--sidebar)',
      card: 'var(--card)',
      background: 'var(--background)',
      secondary: 'var(--secondary)',
      border: 'var(--border)',
      foreground: 'var(--foreground)',
      'muted-foreground': 'var(--muted-foreground)',
      highlight: 'var(--highlight)',
    },
    extend: {
      fontFamily: { sans: ['Inter', 'Inter fallback', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
