/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          dark: "#0f172a",
          card: "#1e293b",
          highlight: "#38bdf8",
          fake: "#ef4444",
          real: "#10b981"
        }
      }
    },
  },
  plugins: [],
}
