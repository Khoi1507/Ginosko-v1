import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#0f1724',
        panel: '#131d2f',
        border: '#263244',
        accent: '#d0a85f',
        stable: '#22c55e',
        weak: '#f59e0b',
        error: '#ef4444',
        grounded: '#3b82f6',
        disputed: '#a855f7',
        unresolved: '#eab308',
        recommended: '#14b8a6'
      }
    },
  },
  plugins: [],
} satisfies Config;
