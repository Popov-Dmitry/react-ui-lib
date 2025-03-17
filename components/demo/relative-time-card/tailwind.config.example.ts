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
        "gray-900": "var(--ds-gray-900)",
        "background-100": "var(--ds-background-100)",

        //context card
        "gray-1000": "var(--ds-gray-1000)",
      }
    }
  },
  plugins: []
};
