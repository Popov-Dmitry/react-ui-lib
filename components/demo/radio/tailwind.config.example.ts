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
        "gray-200": "var(--ds-gray-200)",
        "gray-500": "var(--ds-gray-500)",
        "gray-700": "var(--ds-gray-700)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)",
        "background-100": "var(--ds-background-100)"
      }
    }
  },
  plugins: []
};
