/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './**/*.{js,ts,jsx,tsx,html,css}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Arial', 'sans-serif'],
        serif: ['Times', 'serif'],
        mono: ['Courier New', 'monospace'],
      },
      backgroundImage: (theme) => ({
        'gradient-gray': `linear-gradient(180deg, ${theme(
          'colors.gray.800'
        )} 0%, ${theme('colors.gray.50')} 100%)`,
      }),
      colors: {
        whatsapp: '#25D366',
        primary: {
          50: '#E2EAB8',
          100: '#C5D09C',
          200: '#A8B882',
          300: '#8B9A53',
          400: '#7A8E3D',
          500: '#99CC00',
          600: '#88B300',
          700: '#779B00',
          800: '#668600',
          900: '#557A00',
        },
        secondary: {
          50: '#F8E1B3',
          100: '#F1C88A',
          200: '#EAB263',
          300: '#E19A3C',
          400: '#D68A29',
          500: '#EE8800',
          600: '#D57B00',
          700: '#BD6E00',
          800: '#A86100',
          900: '#8D5200',
        },
      },
      animation: {
        slideDown: 'slideDown 0.5s ease-in-out forwards',
        MenuSlideDown: 'MenuSlideDown 0.5s ease-in-out forwards',
      },
      keyframes: {
        slideDown: {
          '0%': {
            transform: 'translateY(-100%)',
            opacity: 0,
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: 1,
          },
        },
      },
    },
  },
  plugins: [require('tailwindcss-filters')],
};
