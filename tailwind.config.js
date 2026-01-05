/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "canela-light": ["Canela Light", "sans-serif"],
        "quicksand": ["Quicksand Regular", "sans-serif"],
      },
    },
  },
  plugins: [],
}