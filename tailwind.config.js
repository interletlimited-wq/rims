/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1F3864",
          50: "#eef2f9",
          100: "#d9e2f3",
          600: "#2E5496",
          700: "#1F3864",
          800: "#162a4d",
        },
        accent: {
          DEFAULT: "#C55A11",
          50: "#fdf1e8",
          600: "#C55A11",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
