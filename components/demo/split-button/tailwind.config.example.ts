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
      colors: {
        "gray-300": "var(--ds-gray-300)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)"
      }
    }
  },
  plugins: []
};
