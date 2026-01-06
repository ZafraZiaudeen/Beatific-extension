/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "canela-light": ["Canela Light", "serif"],
        "quicksand": ["Quicksand Regular", "sans-serif"],
      },
    },
  },
  plugins: [],
}