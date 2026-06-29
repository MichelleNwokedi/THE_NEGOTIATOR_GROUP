/** @type {import('tailwindcss').Config} */
// The site's exact design lives in src/styles/global.css (ported verbatim).
// Tailwind is configured with the same tokens so new utilities stay on-brand.
export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
      extend: {
        colors: {
          char: "#0b0b0c",
          "char-2": "#141416",
          gold: "#c9a45c",
          "gold-bright": "#e9cd8f",
          champagne: "#e7c987",
          beige: "#f4efe7",
          line: "rgba(201,164,92,0.18)",
        },
        fontFamily: {
          display: ['"Playfair Display"', "serif"],
          body: ['Inter', "system-ui", "sans-serif"],
          util: ['Montserrat', "system-ui", "sans-serif"],
        },
      },
    },
    plugins: [],
  };
  