/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './**/*.{js,ts,jsx,tsx,html,css}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        serif: ['Zilla Slab', 'serif'],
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
          50: '#FFF4CC',
          100: '#FFE699',
          200: '#FFD766',
          300: '#FFC933',
          400: '#FFBB14',
          500: '#FFCA05',
          600: '#DBA404',
          700: '#B78004',
          800: '#926403',
          900: '#744E02',
        },
        secondary: {
          50: '#E4E3E3',
          100: '#C4C3C3',
          200: '#A3A2A3',
          300: '#838183',
          400: '#636163',
          500: '#231F20',
          600: '#1F1B1C',
          700: '#1A1617',
          800: '#141213',
          900: '#100E0E',
        },
      },
      animation: {
        slideDown: 'slideDown 0.5s ease-in-out forwards',
        MenuSlideDown: 'MenuSlideDown 0.5s ease-in-out forwards',
      },
      fontSize: {
        'xs-custom': '10px',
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
  plugins: [],
};
