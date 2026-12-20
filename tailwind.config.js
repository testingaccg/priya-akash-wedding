/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#F7EEDC',
        cream: '#F0E4CA',
        sage: {
          DEFAULT: '#2E4735',
          mid: '#4D6652',
          soft: '#DFE5DA',
        },
        brass: {
          DEFAULT: '#B58D47',
          light: '#DFC487',
          muted: '#7B5E28',
        },
        blush: '#D8ABA0',
        marigold: '#D4882A',
        ink: '#2B231D',
        muted: '#6A5E52',
        // Legacy aliases for shared HostLinkMaker/Toaster
        ivory: '#F7EEDC',
        sindoor: { DEFAULT: '#2E4735', deep: '#213426', bright: '#3D5B45' },
        kansa: { DEFAULT: '#B58D47', light: '#DFC487', muted: '#7B5E28' },
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', 'serif'],
      },
    },
  },
  plugins: [],
}
