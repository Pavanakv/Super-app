/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e9fbe9",
          100: "#c8f5c8",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
        },
        ink: "#0f1222",
        surface: {
          DEFAULT: "#0c0c0e",
          card: "#16161a",
          border: "#2a2a30",
        },
      },
      boxShadow: {
        card: "0 8px 24px -8px rgba(15,18,34,0.18)",
      },
    },
  },
  plugins: [],
};