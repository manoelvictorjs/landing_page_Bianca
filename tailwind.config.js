/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#142B42',
          DEFAULT: '#5B8BB5',
          blue: '#4A7195',
          light: '#8FB5D4',
          cream: '#FBF7F0',
          gold: '#E8BE8C',
          goldsoft: '#D9B27A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
