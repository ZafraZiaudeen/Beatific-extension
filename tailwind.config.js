/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        canela: ["Canela", "serif"],
        quicksand: ["Quicksand", "sans-serif"],
      },
      keyframes: {
        "slide-in-top": {
          "0%": {
            transform: "translate(-50%, -500px)",
            opacity: "0",
          },
          "100%": {
            transform: "translate(-50%, 0)",
            opacity: "1",
          },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "fadeInOut": {
          "0%": { opacity: "1" },
          "50%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in-bl": {
          "0%": {
            transform: "scale(0)",
            transformOrigin: "0% 100%",
            opacity: "1",
          },
          "100%": {
            transform: "scale(1)",
            transformOrigin: "0% 100%",
            opacity: "1",
          },
        },
        "scale-out-bl": {
          "0%": {
            transform: "scale(1)",
            transformOrigin: "0% 100%",
            opacity: "1",
          },
          "100%": {
            transform: "scale(0)",
            transformOrigin: "0% 100%",
            opacity: "1",
          },
        },
        "scale-in-ver-top": {
          "0%": {
            transform: "scaleY(0)",
            transformOrigin: "100% 0%",
            opacity: "1",
          },
          "100%": {
            transform: "scaleY(1)",
            transformOrigin: "100% 0%",
            opacity: "1",
          },
        },
        "scale-up-center": {
          "0%": {
            transform: "scale(0.5)",
          },
          "100%": {
            transform: "scale(1)",
          },
        },
        "scale-out-center": {
          "0%": {
            transform: "scale(1)",
            opacity: "1",
          },
          "100%": {
            transform: "scale(0)",
            opacity: "1",
          },
        },
        "scale-up-bl": {
          "0%": {
            transform: "scale(0.5)",
            transformOrigin: "0% 100%",
          },
          "100%": {
            transform: "scale(1)",
            transformOrigin: "0% 100%",
          },
        },
        "fade-in-right": {
          "0%": {
            transform: "translateX(50px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
          },
        },
        "scale-up-br": {
          "0%": {
            transform: "scale(0.3)",
            transformOrigin: "100% 100%",
          },
          "100%": {
            transform: "scale(1)",
            transformOrigin: "100% 100%",
          },
        },
        "scale-out-br": {
          "0%": {
            transform: "scale(1)",
            transformOrigin: "100% 100%",
            opacity: "1",
          },
          "100%": {
            transform: "scale(0)",
            transformOrigin: "100% 100%",
            opacity: "1",
          },
        },
        "bump": {
          "0%, 100%": {
            transform: "translateY(0)",
            boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
          },
          "25%, 75%": {
            transform: "translateY(-10px)",
            boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
          },
        },
        "delay": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "lineAnimation": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "slide-in": "slide-in-top 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) both",
        "fade-in": "fade-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) both",
        "fade-out": "fade-out 0.5s ease-out both",
        "fade-in-right": "fade-in-right 0.3s cubic-bezier(0.39, 0.575, 0.565, 1) both",
        "scale-in-bl": "scale-in-bl 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
        "scale-out-bl": "scale-out-bl 0.2s cubic-bezier(0.55, 0.085, 0.68, 0.53) both",
        "scale-in-ver-top": "scale-in-ver-top 0.5s cubic-bezier(0.23, 1, 0.32, 1) both",
        "scale-up-center": "scale-up-center 0.2s cubic-bezier(0.39, 0.575, 0.565, 1) both",
        "scale-out-center": "scale-out-center 0.2s cubic-bezier(0.55, 0.085, 0.68, 0.53) both",
        "scale-up-bl": "scale-up-bl 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both",
        "scale-up-br": "scale-up-br 0.3s cubic-bezier(0.39, 0.575, 0.565, 1) both",
        "scale-out-br": "scale-out-br 0.2s cubic-bezier(0.55, 0.085, 0.68, 0.53) both",
        "bump": "bump 1s ease-in-out 5",
        "delay": "delay 0.5s forwards",
        "lineAnimation": "lineAnimation 1s ease-in-out",
      },
    },
  },
  plugins: [],
}