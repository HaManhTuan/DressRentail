import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      /* Typography - Luxury Fonts */
      fontFamily: {
        display: ["'Playfair Display'", 'serif'],
        body: ["'Montserrat'", 'sans-serif'],
        'admin-sans': ["'Be Vietnam Pro'", 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'admin-sm': ['15px', { lineHeight: '1.625' }],
        'admin-base': ['16px', { lineHeight: '1.625' }],
      },

      /* Elegance & Luxury Color Palette */
      colors: {
        /* Primary Colors - Warm Metals & Jewel Tones */
        champagne: {
          DEFAULT: '#f5e6d3',
          dark: '#ede5d9',
          light: '#faf8f3',
        },
        'rose-gold': {
          DEFAULT: '#d4a574',
          light: '#e5b89a',
          dark: '#b8946d',
          lighter: '#eddcc7',
        },
        cream: {
          DEFAULT: '#faf8f3',
          dark: '#f5ede2',
        },
        ivory: '#f9f6f1',

        /* Secondary Colors - Premium Neutrals */
        charcoal: {
          DEFAULT: '#2d2d2d',
          light: '#404040',
        },
        taupe: {
          DEFAULT: '#9b9390',
          light: '#b5b0ab',
          lighter: '#d4d0cb',
        },

        /* Accent Colors - Fashion Statement */
        blush: {
          DEFAULT: '#fad7e1',
          deep: '#e8a9bd',
        },
        sage: {
          DEFAULT: '#a8b5a8',
          light: '#c5cdc5',
        },
        burgundy: '#6b3e45',
      },

      /* Border Radius - Soft & Elegant */
      borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
        full: '9999px',
      },

      /* Shadow - Luxury Effects */
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        luxury: '0 15px 40px -10px rgba(212, 165, 116, 0.2)',
        'luxury-hover': '0 25px 50px -12px rgba(212, 165, 116, 0.3)',
      },

      /* Animation - Smooth & Elegant */
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in',
        'fade-out': 'fadeOut 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.5s ease-out',
        'fade-in-down': 'fadeInDown 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'slide-in-left': 'slideInLeft 0.4s ease-out',
        'slide-in-up': 'slideInUp 0.4s ease-out',
        'slide-in-down': 'slideInDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'scale-bounce': 'scaleBounce 0.6s ease-in-out',
      },

      /* Keyframes for animations */
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeOut: { '0%': { opacity: '1' }, '100%': { opacity: '0' } },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0)' } },
        slideInLeft: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(0)' } },
        slideInUp: { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
        slideInDown: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(0)' } },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scaleBounce: { '0%, 100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.05)' } },
      },

      /* Spacing - Consistent Grid */
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '2.5rem',
        '3xl': '3rem',
        '4xl': '4rem',
      },

      /* Transition Duration - Smooth Interactions */
      transitionDuration: {
        fast: '150ms',
        normal: '300ms',
        slow: '500ms',
      },

      /* Z-Index - Layering */
      zIndex: {
        auto: 'auto',
        0: '0',
        10: '10',
        20: '20',
        30: '30',
        40: '40',
        50: '50',
        dropdown: '1000',
        modal: '1050',
        tooltip: '1100',
      },
    },
  },
  plugins: [],
} satisfies Config
