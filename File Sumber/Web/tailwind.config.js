/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: '#00172F',
        vida: {
          mint: '#01EA75',
          brand: '#00C763',
          navy: '#00172F',
          ink: '#0A0D12',
          text: '#181D27',
          muted: '#535862',
          border: '#EAECF0',
          line: '#D5D7DA',
          wash: '#ECFDF3',
          slate: '#F4F5FB',
          surface: '#FAFAFA',
          alert: '#D92D20',
        },
        sehat: {
          50: '#ECFDF3',
          100: '#D1FADF',
          500: '#01EA75',
          600: '#00C763',
          700: '#009E4F',
          800: '#006B35',
          900: '#00172F',
        },
        amberwarm: {
          400: '#01EA75',
          500: '#01EA75',
          600: '#00C763',
        },
      },
    },
  },
  plugins: [],
}
