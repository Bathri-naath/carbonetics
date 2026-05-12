/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  "#f2f5f0",
          100: "#e8ede4",
          200: "#d0dbc8",
          300: "#a8bfa0",
          400: "#7a9e6e",
          500: "#4a7a3a",
          600: "#3a6030",
          700: "#2d4a25",
          800: "#1e3019",
          900: "#111a0e",
        },
        dark: {
          bg: "#2d3828",
          card: "#364230",
          text: "#c8d4c0",
        },
        cream: "#f4f7f0",
        accent: "#4ade80",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
