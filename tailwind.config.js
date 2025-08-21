/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D97706', // Amber 700 - Warm, inviting
        secondary: '#16A34A', // Green 600 - Complementary, fresh
        accent: '#FEF3C7', // Amber 100 - Light accent
        dark: '#374151', // Gray 700 - Text
        light: '#F9FAFB', // Gray 50 - Background
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #D97706, #FBBF24)', // Amber 700 to Amber 400
      }
    },
  },
  plugins: [],
}