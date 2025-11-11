/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7c3aed", // violet
        accent: "#06b6d4", // cyan
      },
      backgroundImage: {
        "grid-dots": "radial-gradient(#ffffff05 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
