/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': 'hsl(210, 70%, 50%)',
        'accent': 'hsl(130, 60%, 50%)',
        'destructive': 'hsl(0, 70%, 50%)',
        'bg': 'hsl(214, 20%, 95%)',
        'surface': 'hsl(0, 0%, 100%)',
        'border': 'hsl(210, 20%, 80%)',
        'text-primary': 'hsl(210, 20%, 20%)',
        'text-secondary': 'hsl(210, 20%, 40%)',
        'dark': {
          'bg': 'hsl(210, 20%, 5%)',
          'surface': 'hsl(210, 20%, 10%)',
          'border': 'hsl(210, 20%, 20%)',
          'text-primary': 'hsl(210, 20%, 90%)',
          'text-secondary': 'hsl(210, 20%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 30%, 0.1)',
        'modal': '0 16px 32px hsla(210, 20%, 30%, 0.2)',
        'dark-card': '0 4px 12px hsla(210, 20%, 0%, 0.3)',
        'dark-modal': '0 16px 32px hsla(210, 20%, 0%, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}