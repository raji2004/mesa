const { hairlineWidth } = require('nativewind/theme');
const plugin = require('tailwindcss/plugin');
const { light, dark, radius } = require('./theme/tokens');

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

const cssVars = (palette) =>
  Object.fromEntries(Object.entries(palette).map(([name, hex]) => [`--${name}`, channels(hex)]));

const colors = Object.fromEntries(
  Object.keys(light).map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`])
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      borderRadius: Object.fromEntries(Object.entries(radius).map(([k, v]) => [k, `${v}px`])),
      borderWidth: { hairline: hairlineWidth() },
      // React Native needs one family per weight, so weight lives in the family name.
      fontFamily: {
        sans: ['Inter_400Regular'],
        'sans-medium': ['Inter_500Medium'],
        'sans-semibold': ['Inter_600SemiBold'],
        'sans-bold': ['Inter_700Bold'],
        serif: ['NotoSerif_400Regular'],
        'serif-bold': ['NotoSerif_700Bold'],
        'serif-italic': ['NotoSerif_400Regular_Italic'],
        'serif-bold-italic': ['NotoSerif_700Bold_Italic'],
      },
      // Keep in sync with lib/utils.ts so tailwind-merge treats these as sizes.
      fontSize: {
        display: ['40px', { lineHeight: '48px' }],
        headline: ['30px', { lineHeight: '36px' }],
        title: ['24px', { lineHeight: '30px' }],
        subtitle: ['20px', { lineHeight: '26px' }],
        overline: ['12px', { lineHeight: '16px', letterSpacing: '1.6px' }],
      },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [
    require('tailwindcss-animate'),
    plugin(({ addBase }) => addBase({ ':root': cssVars(light), '.dark:root': cssVars(dark) })),
  ],
};
