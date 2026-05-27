/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-white': '#FAF7F2',
        'warm-card': '#FFFFFF',
        'accent': '#C9A96E',
        'accent-dark': '#B8955A',
        'accent-secondary': '#9C7B8E',
        'warning-amber': '#D97706',
        'danger-red': '#DC2626',
        'text-primary': '#1C1C1C',
        'text-muted': '#8C7B6B',
        'border-warm': '#E8E0D5',
        'premium-gold': '#C9A96E',
        status: {
          success: '#16a34a',
          warning: '#ca8a04',
          error: '#dc2626',
        }
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
