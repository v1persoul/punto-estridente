// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        estridente: {
          red: "#e33c3a",
          black: "#0A0A0A",
          white: "#FFFFFF",
          accent: "#007FFF", // o verde ácido #39FF14
        },
      },
      fontFamily: {
        title: ["Space Grotesk", "sans-serif"],
        body: ["Archivo", "sans-serif"],
      },
    },
  },
  plugins: [],
};