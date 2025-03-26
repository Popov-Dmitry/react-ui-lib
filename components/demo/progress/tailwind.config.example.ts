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
        "blue-700": "var(--ds-blue-700)",
        "red-700": "var(--ds-red-700)",
        "amber-700": "var(--ds-amber-700)",
        "gray-200": "var(--ds-gray-200)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)"
      }
    }
  },
  plugins: []
};
