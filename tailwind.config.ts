/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        elevated: 'rgb(var(--elevated) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        faint: 'rgb(var(--faint) / <alpha-value>)',
        navy: {
          50: '#eef2fb',
          100: '#d9e2f6',
          200: '#b3c5ec',
          300: '#849fdd',
          400: '#5577c9',
          500: '#3758ad',
          600: '#274390',
          700: '#1d3373',
          800: '#14244f',
          900: '#0b1734',
          950: '#060e22'
        },
        accent: {
          50: '#f2f0ff',
          100: '#e7e3ff',
          200: '#d1caff',
          300: '#b1a4ff',
          400: '#9581ff',
          500: '#7c63f6',
          600: '#6a4ce8',
          700: '#593cc9',
          800: '#4932a3',
          900: '#3d2d82'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11, 23, 52, 0.04), 0 8px 24px -12px rgba(11, 23, 52, 0.12)',
        lift: '0 18px 40px -18px rgba(11, 23, 52, 0.28)',
        glow: '0 0 0 1px rgba(124, 99, 246, 0.18), 0 18px 50px -20px rgba(124, 99, 246, 0.45)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease both',
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
