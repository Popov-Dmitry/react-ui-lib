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
        "red-600": "var(--ds-red-600)",
        "red-900": "var(--ds-red-900)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-alpha-100": "var(--ds-gray-alpha-100)",
        "background-100": "var(--ds-background-100)",
        "menu-link": "var(--ds-menu-link)"
      },
      boxShadow: {
        "menu": "var(--ds-shadow-menu)"
      }
    }
  },
  plugins: []
};
