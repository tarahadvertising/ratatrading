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
          50: '#FBF6E7',
          100: '#F6E8C2',
          200: '#F0D899',
          300: '#EAC86F',
          400: '#E5BC51',
          500: '#E0BB43', // base
          600: '#C9A63D',
          700: '#A78933',
          800: '#836C29',
          900: '#665421',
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
