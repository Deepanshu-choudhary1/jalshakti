import colors from "tailwindcss/colors";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: colors.gray, // restores Tailwind's gray scale
        "ocean-dark": "#1e3a8a",
        "ocean": "#3b82f6",
        "ocean-light": "#93c5fd",
      },
    },
  },
  plugins: [],
};
