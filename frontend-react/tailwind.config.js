/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: '#7A7D5C',      // The main left-side background
        brandYellow: '#FCD116', // The bright yellow accent
        darkBg: '#121212',
        cardBg: '#1E1E1E',
        textMuted: '#A0A0A0'
      },
      fontFamily: {
        // We use Oswald to mimic the tall, bold compressed font in the image
        display: ['Oswald', 'sans-serif'], 
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}