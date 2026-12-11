/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1220",
        panel: "#111c2e",
        line: "#243248",
        muted: "#8b9bb2",
        brand: "#f97316",
      },
      boxShadow: { glow: "0 0 30px rgba(249,115,22,.15)" },
    },
  },
  plugins: [],
};
