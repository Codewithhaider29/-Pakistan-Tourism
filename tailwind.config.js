/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#047857", // Dark Green (Pakistan Theme)
        secondary: "#FACC15", // Yellow/Gold
        accent: "#D97706", // Orange Accent
        dark: "#1E293B", // Dark Blue-Grey
        light: "#F1F5F9", // Light Grey
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
      backgroundImage: {
        "hero-banner": "url('/assets/hero-banner.jpg')",
      },
    },
  },
  plugins: [],
};
