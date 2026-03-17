import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          900: '#091f14',
          800: '#0d3321',
          700: '#1a5c3a',
          600: '#2a7d52',
          100: '#eaf4ee',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light:   '#e8c97e',
          pale:    '#fdf6e3',
        },
        cream: '#faf8f3',
      },
      fontFamily: {
        sans:  ['Outfit', 'sans-serif'],
        serif: ['Amiri',  'serif'],
      },
    },
  },
  plugins: [],
}

export default config