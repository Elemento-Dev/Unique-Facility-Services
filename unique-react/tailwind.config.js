export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#1674D8',
        'dark-blue': '#0D6196',
        'navy-blue': '#00335A',
        'primary-green': '#319E2C',
        'dark-green': '#136211',
        'soft-green': '#60A05E',
        'gold': '#FEDE58',
        'light-mint': '#D8F2ED',
        'pale-green': '#A7D2A5',
      },
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
    },
  },
}
