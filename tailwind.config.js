/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       colors: {
        primary: {
          DEFAULT: '#0d9488', // teal-600
          hover: '#0f766e'   // teal-700
        }
      }
    },
  },
  plugins: [],
}