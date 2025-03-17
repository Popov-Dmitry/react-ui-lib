/** @type {import("tailwindcss").Config} */

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      animation: {
        "fade-spin": "fadeSpin 1.2s linear infinite"
      },
      keyframes: {
        fadeSpin: {
          "0%": { opacity: "0.15" },
          "100%": { opacity: "1" },
        }
      }
    }
  },
  plugins: []
};
