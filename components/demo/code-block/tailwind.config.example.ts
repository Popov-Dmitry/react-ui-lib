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
        "gray-400": "var(--ds-gray-400)",
        "gray-900": "var(--ds-gray-900)",
        "background-200": "var(--ds-background-200)",

        //button
        "red-800": "var(--ds-red-800)",
        "red-900": "var(--ds-red-900)",
        "amber-800": "var(--ds-amber-800)",
        "amber-850": "var(--ds-amber-850)",
        "gray-100": "var(--ds-gray-100)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-1000-h": "var(--ds-gray-1000)-h",
        "gray-alpha-200": "var(--ds-gray-alpha-200)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "background-100": "var(--ds-background-100)",

        //select
        "red-900-alpha-160": "var(--ds-red-900-alpha-160)",
        "error": "var(--geist-error)",
      },
      //button
      boxShadow: {
        "focus-ring": "var(--ds-focus-ring)",
        "border-small": "var(--ds-shadow-border-small)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "fade-out": "fadeOut 1s ease-out forwards"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", scale: "0.5" },
          "20%": { opacity: "1", scale: "1" },
          "80%": { opacity: "1", scale: "1" },
          "100%": { opacity: "0", scale: "0.5" }
        },
        fadeOut: {
          "0%": { opacity: "1", scale: "1" },
          "20%": { opacity: "0", scale: "0.5" },
          "80%": { opacity: "0", scale: "0.5" },
          "100%": { opacity: "1", scale: "1" }
        }
      }
    }
  },
  plugins: []
};
