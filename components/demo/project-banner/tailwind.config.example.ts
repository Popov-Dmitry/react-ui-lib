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
        "blue-400": "var(--ds-blue-400)",
        "blue-500": "var(--ds-blue-500)",
        "blue-900": "var(--ds-blue-900)",
        "blue-1000": "var(--ds-blue-1000)",
        "red-100": "var(--ds-red-100)",
        "red-400": "var(--ds-red-400)",
        "red-500": "var(--ds-red-500)",
        "red-900": "var(--ds-red-900)",
        "red-1000": "var(--ds-red-1000)",
        "amber-100": "var(--ds-amber-100)",
        "amber-400": "var(--ds-amber-400)",
        "amber-500": "var(--ds-amber-500)",
        "amber-900": "var(--ds-amber-900)",
        "amber-1000": "var(--ds-amber-1000)"
      }
    }
  },
  plugins: []
};
