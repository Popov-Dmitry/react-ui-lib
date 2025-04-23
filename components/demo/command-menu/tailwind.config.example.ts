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
        "gray-100": "var(--ds-gray-100)",
        "gray-900": "var(--ds-gray-900)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-alpha-100": "var(--ds-gray-alpha-100)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "background-100": "var(--ds-background-100)",
        "background-200": "var(--ds-background-200)",
        "background-200-alpha-800": "var(--ds-background-200-alpha-800)",
        "accents-1": "var(--accents-1)",
        "accents-2": "var(--accents-2)",
        "overlay": "var(--ds-overlay)"
      },
      boxShadow: {
        "border": "var(--ds-shadow-border)",
        "border-small": "var(--ds-shadow-border-small)",
        "border-medium": "var(--ds-shadow-border-medium)",
        "border-large": "var(--ds-shadow-border-large)",
        "tooltip": "var(--ds-shadow-tooltip)",
        "menu": "var(--ds-shadow-menu)",
        "modal": "var(--ds-shadow-modal)",
        "fullscreen": "var(--ds-shadow-fullscreen)"
      }
    }
  },
  plugins: []
};
