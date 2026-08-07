/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        agro: {
          bg: '#05130d',
          sidebar: '#071911',
          card: '#0a2217',
          cardBorder: '#123827',
          emerald: '#10b981',
          bright: '#00c853',
          muted: '#8ba898',
          subtle: '#4d705c'
        },
        primary: '#10b981',
        secondary: '#00c853',
        surface: '#0a2217'
      },
      boxShadow: {
        float: '0 35px 120px rgba(0, 200, 83, 0.12)',
        glow: '0 0 20px rgba(16, 185, 129, 0.25)',
        card: '0 4px 20px rgba(0, 0, 0, 0.3)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.4s ease-out both'
      }
    }
  },
  plugins: []
};

