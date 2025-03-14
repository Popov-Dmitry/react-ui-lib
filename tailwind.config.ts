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
        "blue-100": {
          light: "oklch(97.32% 0.0141 251.56)",
          dark: "oklch(22.17% 0.069 259.89)"
        },
        "blue-200": {
          light: "oklch(96.29% 0.0195 250.59)",
          dark: "oklch(25.45% 0.0811 255.8)"
        },
        "blue-300": {
          light: "oklch(94.58% 0.0293 249.84870)",
          dark: "oklch(30.86% 0.1022 255.21)"
        },
        "blue-400": {
          light: "oklch(91.58% 0.0473 245.11621)",
          dark: "oklch(34.1% 0.121 254.74)"
        },
        "blue-500": {
          light: "oklch(82.75% 0.0979 248.48)",
          dark: "oklch(38.5% 0.1403 254.4)"
        },
        "blue-600": {
          light: "oklch(73.08% 0.1583 248.13332)",
          dark: "oklch(64.94% 0.1982 251.81318)"
        },
        "blue-700": {
          light: "oklch(57.61% 0.2508 258.23)",
          dark: "oklch(57.61% 0.2321 258.23)"
        },
        "blue-800": {
          light: "oklch(51.51% 0.2399 257.85)",
          dark: "oklch(51.51% 0.2307 257.85)"
        },
        "blue-900": {
          light: "oklch(53.18% 0.2399 256.99005)",
          dark: "oklch(71.7% 0.1648 250.793603)" },
        "blue-1000": {
          light: "oklch(26.67% 0.1099 254.34)",
          dark: "oklch(96.75% 0.0179 242.42342)"
        },
        "red-100": {
          light: "oklch(96.5% 0.0223 13.09)",
          dark: "oklch(22.1% 0.0657 15.11)"
        },
        "red-200": {
          light: "oklch(95.41% 0.0299 14.252646)",
          dark: "oklch(25.93% 0.0834 19.02)"
        },
        "red-300": {
          light: "oklch(94.33% 0.0369 15.011509)",
          dark: "oklch(31.47% 0.1105 20.96)"
        },
        "red-400": {
          light: "oklch(91.51% 0.0471 19.8)",
          dark: "oklch(35.27% 0.1273 21.23)"
        },
        "red-500": {
          light: "oklch(84.47% 0.1018 17.71)",
          dark: "oklch(40.68% 0.1479 23.16)"
        },
        "red-600": {
          light: "oklch(71.12% 0.1881 21.22)",
          dark: "oklch(62.56% 0.2277 23.03)"
        },
        "red-700": {
          light: "oklch(62.56% 0.2524 23.03)",
          dark: "oklch(62.56% 0.2234 23.03)"
        },
        "red-800": {
          light: "oklch(58.19% 0.2482 25.15)",
          dark: "oklch(58.01% 0.227 25.12)"
        },
        "red-900": {
          light: "oklch(54.99% 0.232 25.29)",
          dark: "oklch(69.96% 0.2136 22.03)"
        },
        "red-1000": {
          light: "oklch(24.8% 0.1041 18.86)",
          dark: "oklch(95.6% 0.0293 6.61)"
        },
        "amber-100": {
          light: "oklch(97.48% 0.0331 85.79)",
          dark: "oklch(22.46% 0.0538 76.04)"
        },
        "amber-200": {
          light: "oklch(96.81% 0.0495 90.24227)",
          dark: "oklch(24.95% 0.0642 64.78)"
        },
        "amber-300": {
          light: "oklch(95.93% 0.0636 90.52)",
          dark: "oklch(32.34% 0.0837 63.83)"
        },
        "amber-400": {
          light: "oklch(91.02% 0.1322 88.25)",
          dark: "oklch(35.53% 0.0903 66.297071)"
        },
        "amber-500": {
          light: "oklch(86.55% 0.1583 79.63)",
          dark: "oklch(41.55% 0.1044 67.98)"
        },
        "amber-600": {
          light: "oklch(80.25% 0.1953 73.59)",
          dark: "oklch(75.04% 0.1737 74.49)"
        },
        "amber-700": {
          light: "oklch(81.87% 0.1969 76.46)",
          dark: "oklch(81.87% 0.1969 76.46)"
        },
        "amber-800": {
          light: "oklch(77.21% 0.1991 64.28)",
          dark: "oklch(77.21% 0.1991 64.28)"
        },
        "amber-900": {
          light: "oklch(52.79% 0.1496 54.65)",
          dark: "oklch(77.21% 0.1991 64.28)"
        },
        "amber-1000": {
          light: "oklch(30.83% 0.099 45.48)",
          dark: "oklch(96.7% 0.0418 84.59)"
        },
        "green-100": {
          light: "oklch(97.59% 0.0289 145.42)",
          dark: "oklch(23.09% 0.0716 149.68)"
        },
        "green-200": {
          light: "oklch(96.92% 0.037 147.15)",
          dark: "oklch(27.12% 0.0895 150.09)"
        },
        "green-300": {
          light: "oklch(94.6% 0.0674 144.23)",
          dark: "oklch(29.84% 0.096 149.25)"
        },
        "green-400": {
          light: "oklch(91.49% 0.0976 146.24)",
          dark: "oklch(34.39% 0.1039 147.78)"
        },
        "green-500": {
          light: "oklch(85.45% 0.1627 146.3)",
          dark: "oklch(44.19% 0.1484 147.2)"
        },
        "green-600": {
          light: "oklch(80.25% 0.214 145.18)",
          dark: "oklch(58.11% 0.1815 146.55)"
        },
        "green-700": {
          light: "oklch(64.58% 0.1746 147.27)",
          dark: "oklch(64.58% 0.199 147.27)"
        },
        "green-800": {
          light: "oklch(57.81% 0.1507 147.5)",
          dark: "oklch(57.81% 0.1776 147.5)"
        },
        "green-900": {
          light: "oklch(51.75% 0.1453 147.65)",
          dark: "oklch(73.1% 0.2158 148.29)"
        },
        "green-1000": {
          light: "oklch(29.15% 0.1197 147.38)",
          dark: "oklch(96.76% 0.056 154.18)"
        },
        "teal-100": {
          light: "oklch(97.72% 0.0359 186.7)",
          dark: "oklch(22.1% 0.0544 178.74)"
        },
        "teal-200": {
          light: "oklch(97.06% 0.0347 180.66)",
          dark: "oklch(25.06% 0.062 178.76)"
        },
        "teal-300": {
          light: "oklch(94.92% 0.0478 182.07)",
          dark: "oklch(31.5% 0.0767 180.99)"
        },
        "teal-400": {
          light: "oklch(92.76% 0.0718 183.78)",
          dark: "oklch(32.43% 0.0763 180.13)"
        },
        "teal-500": {
          light: "oklch(86.88% 0.1344 182.42)",
          dark: "oklch(43.35% 0.1055 180.97)"
        },
        "teal-600": {
          light: "oklch(81.5% 0.161 178.96)",
          dark: "oklch(60.71% 0.1485 180.24)"
        },
        "teal-700": {
          light: "oklch(64.92% 0.1572 181.95)",
          dark: "oklch(64.92% 0.1403 181.95)"
        },
        "teal-800": {
          light: "oklch(57.53% 0.1392 181.66)",
          dark: "oklch(57.53% 0.1392 181.66)"
        },
        "teal-900": {
          light: "oklch(52.08% 0.1251 182.93)",
          dark: "oklch(74.56% 0.1765 182.8)"
        },
        "teal-1000": {
          light: "oklch(32.11% 0.0788 179.82)",
          dark: "oklch(96.46% 0.056 180.29)"
        },
        "purple-100": {
          light: "oklch(96.65% 0.0244 312.18901)",
          dark: "oklch(22.34% 0.0779 316.87)"
        },
        "purple-200": {
          light: "oklch(96.73% 0.0228 309.8)",
          dark: "oklch(25.91% 0.0921 314.41)"
        },
        "purple-300": {
          light: "oklch(94.85% 0.0364 310.15)",
          dark: "oklch(31.98% 0.1219 312.41)"
        },
        "purple-400": {
          light: "oklch(91.77% 0.0614 312.82)",
          dark: "oklch(35.93% 0.1504 309.78)"
        },
        "purple-500": {
          light: "oklch(81.26% 0.1409 310.8)",
          dark: "oklch(40.99% 0.1721 307.92)"
        },
        "purple-600": {
          light: "oklch(72.07% 0.2083 308.19)",
          dark: "oklch(55.5% 0.2191 306.12)"
        },
        "purple-700": {
          light: "oklch(55.5% 0.3008 306.12)",
          dark: "oklch(55.5% 0.2186 306.12)"
        },
        "purple-800": {
          light: "oklch(48.58% 0.2638 305.73)",
          dark: "oklch(48.58% 0.2102 305.73)"
        },
        "purple-900": {
          light: "oklch(47.18% 0.2579 304)",
          dark: "oklch(69.87% 0.2037 309.51)"
        },
        "purple-1000": {
          light: "oklch(23.96% 0.13 305.66)",
          dark: "oklch(96.1% 0.0304 316.46)"
        },
        "pink-100": {
          light: "oklch(95.69% 0.0359 344.62189)",
          dark: "oklch(22.67% 0.0628 354.73)"
        },
        "pink-200": {
          light: "oklch(95.71% 0.0321 353.14)",
          dark: "oklch(26.2% 0.0859 356.68)"
        },
        "pink-300": {
          light: "oklch(93.83% 0.0451 356.29)",
          dark: "oklch(31.15% 0.1067 355.93)"
        },
        "pink-400": {
          light: "oklch(91.12% 0.0573 358.82)",
          dark: "oklch(32.13% 0.1174 356.71)"
        },
        "pink-500": {
          light: "oklch(84.28% 0.0915 356.99)",
          dark: "oklch(37.01% 0.1453 358.39)"
        },
        "pink-600": {
          light: "oklch(74.33% 0.1547 0.24)",
          dark: "oklch(50.33% 0.2089 4.33)"
        },
        "pink-700": {
          light: "oklch(63.52% 0.238 1.01)",
          dark: "oklch(63.52% 0.2346 1.01)"
        },
        "pink-800": {
          light: "oklch(59.51% 0.2339 4.21)",
          dark: "oklch(59.51% 0.2429 4.21)"
        },
        "pink-900": {
          light: "oklch(53.5% 0.2058 2.84)",
          dark: "oklch(69.36% 0.2223 3.91)"
        },
        "pink-1000": {
          light: "oklch(26% 0.0977 359)",
          dark: "oklch(95.74% 0.0326 350.08)"
        },
        "gray-100": {
          light: "hsla(0, 0%, 95%, 1)",
          dark: "hsla(0, 0%, 10%, 1)"
        },
        "gray-200": {
          light: "hsla(0, 0%, 92%, 1)",
          dark: "hsla(0, 0%, 12%, 1)"
        },
        "gray-300": {
          light: "hsla(0, 0%, 90%, 1)",
          dark: "hsla(0, 0%, 16%, 1)"
        },
        "gray-400": {
          light: "hsla(0, 0%, 92%, 1)",
          dark: "hsla(0, 0%, 18%, 1)"
        },
        "gray-500": {
          light: "hsla(0, 0%, 79%, 1)",
          dark: "hsla(0, 0%, 27%, 1)"
        },
        "gray-600": {
          light: "hsla(0, 0%, 66%, 1)",
          dark: "hsla(0, 0%, 53%, 1)"
        },
        "gray-700": {
          light: "hsla(0, 0%, 56%, 1)",
          dark: "hsla(0, 0%, 56%, 1)"
        },
        "gray-800": {
          light: "hsla(0, 0%, 49%, 1)",
          dark: "hsla(0, 0%, 49%, 1)"
        },
        "gray-900": {
          light: "hsla(0, 0%, 40%, 1)",
          dark: "hsla(0, 0%, 63%, 1)"
        },
        "gray-1000": {
          light: "hsla(0, 0%, 9%, 1)",
          dark: "hsla(0, 0%, 97%, 1)"
        }
      }
    }
  },
  plugins: []
};
