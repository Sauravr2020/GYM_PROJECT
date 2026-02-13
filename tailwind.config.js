/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        archivo: ["Archivo", "sans-serif"],
      },
    },
  },
  plugins: [],
  // Optimize CSS output
  future: {
    hoverOnlyWhenSupported: true,
  },
  // Remove unused styles in production
  safelist: [],
  // Additional purge configuration
  purge: {
    enabled: true,
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    options: {
      safelist: ["dark", "light"],
    },
  },
};
