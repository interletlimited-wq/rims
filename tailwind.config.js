/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Navy is the brand anchor and primary action colour (11.1)
        navy: {
          DEFAULT: "#1F3864",
          50: "#EEF2F9",
          100: "#EEF2F9",
          600: "#2E5496", // hover / secondary emphasis
          700: "#1F3864",
          800: "#16294A", // active
          900: "#16294A",
        },
        // Semantic action colours (11.1) — the vivid life of the interface
        success: { DEFAULT: "#26BB68", hover: "#1FA259", bg: "#E8F8EF", text: "#15803D", border: "#A7E8C4" },
        danger: { DEFAULT: "#E64449", hover: "#CF353A", bg: "#FDECEC", text: "#B42318", border: "#F5C2C4" },
        attention: { DEFAULT: "#FF9F43", hover: "#F08B2A", bg: "#FFF4E6", text: "#B45309", border: "#FFD9AE" },
        // Brand accent = attention orange (retires ember #C55A11); landing keeps orange
        accent: { DEFAULT: "#FF9F43", 50: "#FFF4E6", 600: "#F08B2A" },
        // Public / marketing pages only (ported production shell + landing + career guidance).
        // Kept separate from the app's `accent`; the authenticated product never uses these.
        ember: { DEFAULT: "#C55A11", 50: "#FDF1E8" },
        parchment: "#F7F4EE",
        // Structure & text (11.1)
        ink: "#13233F",
        secondary: "#5B6472",
        muted: "#8791A0",
        page: "#F7F9FC",
        hairline: "#E2E8F0",
        control: "#CBD5E1",
        strong: "#94A3B8",
      },
      fontFamily: {
        sans: ['Inter', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        slab: ['"Roboto Slab"', 'Georgia', 'serif'],
      },
      borderRadius: {
        // 2px on all controls (11.3) — never pill, never above 4px
        DEFAULT: "2px",
        control: "2px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.05)",
      },
      screens: {
        // Additive named breakpoints (19.1); keeps Tailwind default sm/md/lg
        tablet: "640px",
        desktop: "1024px",
        wide: "1440px",
      },
    },
  },
  plugins: [],
};
