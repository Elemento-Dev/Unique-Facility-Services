// Fluid text: each size is unchanged up to a 1024px-wide screen, then grows
// smoothly to 12.5% larger at 1536px and wider. Line heights are unitless so
// they scale with the text.
const fluid = (rem, lineHeight) => [
  `clamp(${rem}rem, ${+(rem * 0.75).toFixed(4)}rem + ${+(rem * 0.390625).toFixed(4)}vw, ${+(rem * 1.125).toFixed(4)}rem)`,
  { lineHeight },
];

export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontSize: {
        '3xs': fluid(0.625, '1.4'),   // 10px
        '2xs': fluid(0.6875, '1.4'),  // 11px
        xs: fluid(0.75, '1.3333'),
        sm: fluid(0.875, '1.4286'),
        base: fluid(1, '1.5'),
        lg: fluid(1.125, '1.5556'),
        xl: fluid(1.25, '1.4'),
        '2xl': fluid(1.5, '1.3333'),
      },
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
