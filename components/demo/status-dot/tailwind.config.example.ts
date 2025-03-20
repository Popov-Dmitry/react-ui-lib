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
        "gray-1000": "var(--ds-gray-1000)",
        "error": "var(--geist-error)",
        "warning": "var(--geist-warning)",
        "cyan": "var(--geist-cyan)",
        "accents-2": "var(--accents-2)",
      }
    }
  },
  plugins: []
};
