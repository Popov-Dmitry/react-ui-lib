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
        "red-800": "var(--ds-red-800)",
        "red-900": "var(--ds-red-900)",
        "blue-300": "var(--ds-blue-300)",
        "blue-900": "var(--ds-blue-900)",
        "amber-800": "var(--ds-amber-800)",
        "amber-850": "var(--ds-amber-850)",
        "gray-100": "var(--ds-gray-100)",
        "gray-400": "var(--ds-gray-400)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-1000-h": "var(--ds-gray-1000)-h",
        "gray-alpha-200": "var(--ds-gray-alpha-200)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "background-100": "var(--ds-background-100)",
        "red-300": "var(--ds-red-300)",
        "gray-900": "var(--ds-gray-900)",
        "gray-alpha-500": "var(--ds-gray-alpha-500)",
        "gray-alpha-600": "var(--ds-gray-alpha-600)",
        "foreground": "var(--geist-foreground)",
        "error": "var(--geist-error)",
        "accents-1": "var(--accents-1)",
        "accents-2": "var(--accents-2)"
      },
      boxShadow: {
        "focus-ring": "var(--ds-focus-ring)",
        "border-small": "var(--ds-shadow-border-small)",
        "focus-input": "var(--ds-input-ring)",
        "border": "var(--ds-shadow-border)",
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
