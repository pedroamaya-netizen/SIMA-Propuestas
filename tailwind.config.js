/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Georama"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        georama: ['"Georama"', 'system-ui', 'sans-serif'],
      },
      colors: {
        seniat: {
          blue: '#1A1F53',
          blueDark: '#12163D',
          red: '#C12037',
          yellow: '#FFC60A',
          white: '#FFFFFF',
          ochre: '#E8B45D',
          black: '#010101',
          grid: '#E2E5EC',
          surface: '#F4F5F8',
          ink: '#0F1326',
          muted: '#5A6178',
        },
      },
      letterSpacing: {
        sima: '-0.02em',
      },
    },
  },
  plugins: [],
};
