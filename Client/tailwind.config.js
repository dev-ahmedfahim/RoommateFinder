// Recommended tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], 
  theme: {
    // From your File 1
    extend: {}, // From your File 1
  },
  plugins: [
    require("daisyui"), // From your File 2
  ],
  daisyui: {
    // From your File 2
    themes: ["light", "dark", "cupcake"], // Or any other themes you want
   
  },
};
