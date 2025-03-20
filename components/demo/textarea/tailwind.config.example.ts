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
        "red-300": "var(--ds-red-300)",
        "red-900": "var(--ds-red-900)",
        "gray-100": "var(--ds-gray-100)",
        "gray-700": "var(--ds-gray-700)",
        "gray-900": "var(--ds-gray-900)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "gray-alpha-500": "var(--ds-gray-alpha-500)",
        "gray-alpha-600": "var(--ds-gray-alpha-600)",
        "background-100": "var(--ds-background-100)",
        "foreground": "var(--geist-foreground)",
        "error": "var(--geist-error)"
      },
      boxShadow: {
        "focus-input": "var(--ds-input-ring)"
      }
    }
  },
  plugins: []
};
