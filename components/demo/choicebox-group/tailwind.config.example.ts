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
        "blue-100": "var(--ds-blue-100)",
        "blue-600": "var(--ds-blue-600)",
        "blue-900": "var(--ds-blue-900)",
        "gray-400": "var(--ds-gray-400)",
        "gray-500": "var(--ds-gray-500)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)",
        "background-100": "var(--ds-background-100)"
      }
    }
  },
  plugins: []
};
