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
      //button
      colors: {
        "red-800": "var(--ds-red-800)",
        "red-900": "var(--ds-red-900)",
        "amber-800": "var(--ds-amber-800)",
        "amber-850": "var(--ds-amber-850)",
        "gray-100": "var(--ds-gray-100)",
        "gray-400": "var(--ds-gray-400)",
        "gray-700": "var(--ds-gray-700)",
        "gray-1000": "var(--ds-gray-1000)",
        "gray-1000-h": "var(--ds-gray-1000)-h",
        "gray-alpha-200": "var(--ds-gray-alpha-200)",
        "gray-alpha-400": "var(--ds-gray-alpha-400)",
        "background-100": "var(--ds-background-100)"
      },
      //button
      boxShadow: {
        "focus-ring": "var(--ds-focus-ring)",
        "border-small": "var(--ds-shadow-border-small)",
      },
    }
  },
  plugins: [
    //@ts-ignore
    function ({ addUtilities }) {
      addUtilities({
        ".hide-scrollbar": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none"
        },
        ".hide-scrollbar::-webkit-scrollbar": {
          display: "none"
        },
      });
    },
  ]
};
