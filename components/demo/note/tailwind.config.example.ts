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
        "blue-200": "var(--ds-blue-200)",
        "blue-400": "var(--ds-blue-400)",
        "blue-700": "var(--ds-blue-700)",
        "blue-900": "var(--ds-blue-900)",
        "blue-1000": "var(--ds-blue-1000)",
        "red-100": "var(--ds-red-100)",
        "red-200": "var(--ds-red-200)",
        "red-400": "var(--ds-red-400)",
        "red-800": "var(--ds-red-800)",
        "red-900": "var(--ds-red-900)",
        "red-1000": "var(--ds-red-1000)",
        "amber-100": "var(--ds-amber-100)",
        "amber-200": "var(--ds-amber-200)",
        "amber-400": "var(--ds-amber-400)",
        "amber-900": "var(--ds-amber-900)",
        "amber-1000": "var(--ds-amber-1000)",
        "teal-100": "var(--ds-teal-100)",
        "teal-200": "var(--ds-teal-200)",
        "teal-400": "var(--ds-teal-400)",
        "teal-900": "var(--ds-teal-900)",
        "teal-1000": "var(--ds-teal-1000)",
        "purple-100": "var(--ds-purple-100)",
        "purple-200": "var(--ds-purple-200)",
        "purple-400": "var(--ds-purple-400)",
        "purple-900": "var(--ds-purple-900)",
        "purple-1000": "var(--ds-purple-1000)",
        "pink-100": "var(--ds-pink-100)",
        "gray-400": "var(--ds-gray-400)",
        "gray-700": "var(--ds-gray-700)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-alpha-200": "var(--ds-gray-alpha-200)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)"
      }
    }
  },
  plugins: []
};
