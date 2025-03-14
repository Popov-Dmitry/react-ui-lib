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
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"]
      },
      colors: {
        "gray-400": "var(--ds-gray-400)",
        "gray-900": "var(--ds-gray-900)",
        "background-200": "var(--ds-background-200)"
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
