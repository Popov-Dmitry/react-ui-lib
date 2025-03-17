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
        "red-900": "var(--ds-red-900)",
        "red-900-alpha-160": "var(--ds-red-900-alpha-160)",
        "gray-100": "var(--ds-gray-100)",
        "gray-700": "var(--ds-gray-700)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)",
        "background-100": "var(--ds-background-100)",
        "error": "var(--geist-error)",
      }
    }
  },
  plugins: []
};
