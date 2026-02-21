/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        gridMove: {
          "0%": { backgroundPosition: "0px 0px" },
          "100%": { backgroundPosition: "120px 120px" },
        },
        neonPulse: {
          "0%, 100%": { opacity: "0.6", filter: "brightness(1)" },
          "50%": { opacity: "0.9", filter: "brightness(1.3)" },
        },
      },
      animation: {
        gridMove:
          "gridMove 15s linear infinite, neonPulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
