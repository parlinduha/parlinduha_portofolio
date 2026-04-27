/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spotify: {
          green: '#1DB954',
          greenHover: '#1ed760',
          black: '#121212',
          dark: '#000000',
          card: '#181818',
          light: '#282828',
          elevated: '#242424',
          lighter: '#b3b3b3',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
