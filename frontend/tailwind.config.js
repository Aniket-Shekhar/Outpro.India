/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/data/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0B1220",
          primary: "#0F4CFF",
          accent: "#0FD7C6",
          muted: "#EAF0FF"
        }
      },
      boxShadow: {
        premium: "0 12px 40px rgba(13, 24, 52, 0.12)"
      }
    }
  },
  plugins: []
};
