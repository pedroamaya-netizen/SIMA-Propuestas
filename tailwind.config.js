/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Georama"', 'sans-serif'],
        georama: ['"Georama"', 'sans-serif'],
      },
      colors: {
        gallery: {
          white: '#FFFFFF',
          mist: '#F5F5F7',
          nav: '#FAFAFC',
          navBorder: '#E6E6E8',
          hairline: '#D6D6D6',
        },
        ink: {
          primary: '#1D1D1F',
          secondary: '#707070',
        },
        seniat: {
          blue: '#1A1F53',
          red: '#C12037',
          yellow: '#FFC60A',
          white: '#FFFFFF',
          ochre: '#E8B45D',
          black: '#010101',
          grid: '#E2E5EC',
        },
      },
      borderRadius: {
        gallery: '28px',
        pill: '9999px',
      },
      letterSpacing: {
        sima: '-0.02em',
        display: '-0.03em',
        editorial: '-0.022em',
        ui: '-0.01em',
      },
    },
  },
  plugins: [],
};
