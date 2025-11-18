/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'cinereo': {
          'dark': '#293036',
          'blue': '#003dff',
          'gradient': {
            'from': '#162cf1',
            'to': '#3e87f8'
          }
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
      fontFamily: {
        'raleway': ['Raleway', 'sans-serif'],
        'nunito': ['Nunito', 'sans-serif'],
        'sans': ['Nunito', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(2.5rem, 8vw, 6rem)',
        'h1': 'clamp(2rem, 5vw, 3.5rem)',
        'h2': 'clamp(1.5rem, 4vw, 2.5rem)',
        'h3': 'clamp(1.25rem, 3vw, 1.875rem)',
      },
      lineHeight: {
        'hero': '0.9',
        'tight': '1.1',
        'snug': '1.2',
      },
      letterSpacing: {
        'hero': '-0.02em',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #162cf1 0%, #3e87f8 100%)',
        'gradient-hero': 'linear-gradient(135deg, rgba(22, 44, 241, 0.9) 0%, rgba(62, 135, 248, 0.8) 100%)',
        'gradient-overlay': 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.6) 100%)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 25px rgba(0, 0, 0, 0.15)',
        'card-dark': '0 1px 3px rgba(0, 0, 0, 0.3)',
        'blue': '0 4px 12px rgba(0, 61, 255, 0.3)',
        'glow': '0 0 20px rgba(0, 61, 255, 0.3)',
      },
      backdropBlur: {
        'header': '12px',
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'fadeIn': 'fadeIn 0.6s ease forwards',
        'skeleton': 'skeleton 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        skeleton: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [],
}
