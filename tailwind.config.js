/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0A1F",
        night: "#110F2B",
        surface: "#16143A",
        indigo: { 950: "#1E1B4B" },
        violet: { DEFAULT: "#7C3AED", soft: "#A78BFA", pale: "#C4B5FD" },
        sky: { soft: "#7DD3FC" },
        mint: "#86EFAC",
        muted: "#94A3B8",
        body: "#CBD5E1",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "monospace"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
