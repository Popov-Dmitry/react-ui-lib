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
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-alpha-100": "var(--ds-gray-alpha-100)",
        // material
        "background-100": "var(--ds-background-100)"
      },
      boxShadow: {
        // material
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
