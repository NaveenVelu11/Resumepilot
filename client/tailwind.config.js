/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        ink: {
          950: '#0a0a0f', 900: '#111118', 800: '#1c1c26', 700: '#2a2a38',
          600: '#3d3d52', 500: '#5a5a78', 400: '#7e7e9a', 300: '#a8a8be',
          200: '#d0d0de', 100: '#e8e8f0', 50:  '#f4f4f8',
        },
        paper: {
          950: '#fafaf8', 900: '#f5f4f0', 800: '#eeede8', 700: '#e4e3dc',
        },
        accent: {
          950: '#1e1b4b', 900: '#312e81', 800: '#3730a3', 700: '#4338ca',
          600: '#4f46e5', 500: '#6366f1', 400: '#818cf8', 300: '#a5b4fc',
          200: '#c7d2fe', 100: '#e0e7ff', 50:  '#eef2ff',
        },
        gold: {
          700: '#92680a', 600: '#b07d12', 500: '#c9a84c',
          400: '#d4b96a', 300: '#e8c97a', 100: '#fef9ec',
        },
      },
      spacing: {
        '18': '72px', '22': '88px', '26': '104px',
      },
      maxWidth: {
        'page': '1280px',
      },
      height: {
        'nav': '60px',
      },
      borderRadius: {
        'sm': '6px', 'md': '10px', 'lg': '14px',
        'xl': '18px', '2xl': '24px',
      },
      boxShadow: {
        'xs':     '0 1px 2px rgba(0,0,0,0.05)',
        'sm':     '0 1px 4px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        'md':     '0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)',
        'lg':     '0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
        'xl':     '0 20px 60px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)',
        'accent': '0 4px 20px rgba(99,102,241,0.25)',
        'accent-hover': '0 8px 32px rgba(99,102,241,0.35)',
      },
      animation: {
        'fade-up':  'fadeUp 0.38s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':  'fadeIn 0.22s ease both',
        'shimmer':  'shimmer 1.6s infinite',
        'spin-slow':'spin 2s linear infinite',
      },
      keyframes: {
        fadeUp:  { from: { opacity: 0, transform: 'translateY(14px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
};
