/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff1f5",
          100: "#ffe4ec",
          200: "#fecddc",
          300: "#fda4c0",
          400: "#fb6fa3",
          500: "#f43f86",
          600: "#e11d70",
          700: "#be125c",
          800: "#9f1250",
          900: "#881348",
        },
        champagne: {
          50: "#fffdf7",
          100: "#fff7e6",
          200: "#ffe9b8",
          300: "#ffd77a",
          400: "#f6c453",
          500: "#e0ab2f",
          600: "#c0881f",
          700: "#9a651b",
          800: "#7d501b",
          900: "#684219",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(17, 24, 39, 0.10)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(600px circle at 20% 10%, rgba(244, 63, 134, 0.16), transparent 55%), radial-gradient(700px circle at 80% 20%, rgba(224, 171, 47, 0.18), transparent 55%)",
      },
    },
  },
  plugins: [],
}

