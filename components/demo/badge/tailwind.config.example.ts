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
        "blue-200": "var(--ds-blue-200)",
        "blue-700": "var(--ds-blue-700)",
        "blue-900": "var(--ds-blue-900)",
        "red-200": "var(--ds-red-200)",
        "red-700": "var(--ds-red-700)",
        "red-900": "var(--ds-red-900)",
        "amber-200": "var(--ds-amber-200)",
        "amber-700": "var(--ds-amber-700)",
        "amber-900": "var(--ds-amber-900)",
        "green-200": "var(--ds-green-200)",
        "green-700": "var(--ds-green-700)",
        "green-900": "var(--ds-green-900)",
        "teal-300": "var(--ds-teal-300)",
        "teal-700": "var(--ds-teal-700)",
        "teal-900": "var(--ds-teal-900)",
        "purple-200": "var(--ds-purple-200)",
        "purple-700": "var(--ds-purple-700)",
        "purple-900": "var(--ds-purple-900)",
        "pink-300": "var(--ds-pink-300)",
        "pink-700": "var(--ds-pink-700)",
        "pink-900": "var(--ds-pink-900)",
        "gray-100": "var(--ds-gray-100)",
        "gray-200": "var(--ds-gray-200)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "trial-start": "var(--ds-trial-start)",
        "trial-end": "var(--ds-trial-end)",
        "turbo-start": "var(--ds-turbo-start)",
        "turbo-end": "var(--ds-turbo-end)"
      }
    }
  },
  plugins: []
};
