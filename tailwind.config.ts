import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

export default <Config>{
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#476378',
          50: '#e8eef2',
          100: '#d1dde5',
          200: '#a3bbcb',
          300: '#7599b1',
          400: '#5e8199',
          500: '#476378',
          600: '#3a5263',
          700: '#2d404d',
          800: '#202e38',
          900: '#131c22'
        },
        secondary: {
          DEFAULT: '#a7c65c',
          50: '#f5f9ec',
          100: '#ebf3d9',
          200: '#d7e7b3',
          300: '#c3db8d',
          400: '#b5d174',
          500: '#a7c65c',
          600: '#8fb043',
          700: '#6e8834',
          800: '#4d6024',
          900: '#2c3715'
        },
        accent: {
          DEFAULT: '#4dc4ca',
          50: '#e9f8f9',
          100: '#d3f1f3',
          200: '#a7e3e7',
          300: '#7bd5db',
          400: '#64ccd3',
          500: '#4dc4ca',
          600: '#3aafb5',
          700: '#2d888d',
          800: '#206165',
          900: '#133a3d'
        },
        other: {
          DEFAULT: '#382615',
          50: '#f5f0eb',
          100: '#e0d4c7',
          200: '#c1a98f',
          300: '#a27e57',
          400: '#6d5336',
          500: '#382615',
          600: '#2d1f11',
          700: '#22180d',
          800: '#171009',
          900: '#0b0804'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        'glass-shimmer': 'glassShimmer 3s ease-in-out infinite',
        'liquid-flow': 'liquidFlow 8s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        glassShimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        liquidFlow: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' }
        }
      },
      backdropBlur: {
        xs: '2px'
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(71, 99, 120, 0.15)',
        'glass-lg': '0 25px 50px -12px rgba(71, 99, 120, 0.25)',
        'inner-glass': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.1)'
      }
    }
  },
  plugins: [forms, typography]
}
