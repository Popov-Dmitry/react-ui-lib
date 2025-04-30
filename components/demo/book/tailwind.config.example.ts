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
        "amber-600": "var(--ds-amber-600)",
        "gray-200": "var(--ds-gray-200)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "background-200": "var(--ds-background-200)",
        "book-bind": "var(--ds-book-bind)",
        "book-background": "var(--ds-book-background)"
      },
      boxShadow: {
        "book": "var(--ds-shadow-book)",
        "book-border": "var(--ds-shadow-book-border)"
      }
    }
  },
  plugins: [
    //@ts-ignore
    function({ addUtilities }) {
      addUtilities({
        ".bg-book-gradient": {
          background: "linear-gradient(180deg, rgba(255, 255, 255, .1), rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 0)), hsla(0, 0%, 12%, 1)"
        }
      });
    }
  ]
};
