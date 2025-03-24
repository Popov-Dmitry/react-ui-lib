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
        "gray-700": "var(--ds-gray-700)",
        "gray-900": "var(--ds-gray-900)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "gray-alpha-500": "var(--ds-gray-alpha-500)",
        "background-100": "var(--ds-background-100)",
        "background-200": "var(--ds-background-200)",
        "foreground": "var(--geist-foreground)",
      },
      boxShadow: {
        "focus-input": "var(--ds-input-ring)",
        "error-input": "var(--ds-input-error-ring)",
        "error-input-hover": "var(--ds-input-error-hover-ring)"
      }
    }
  },
  plugins: []
};
