/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#f8f9fa",
        black: "#09090b",
        white: "#ffffff",
        green: {
          DEFAULT: "#16f2b3",
          400: "#3ccf91",
          500: "#10b981",
          600: "#059669",
        },
        "shade-green": "#10b981",
        "slate-black": "#18181b",
        "slate-gray": "#71717a",
        "slate-white": "#e4e4e7",
        "linkedin-color": "#0072b1",
        "behance-color": "#1769ff",
        "email-color": "#EA4335",
      },
      fontFamily: {
        palanquin: ["Outfit", "sans-serif"],
        montserrat: ["Outfit", "sans-serif"],
        prosima: ["Plus Jakarta Sans", "sans-serif"],
        nunito: ["Plus Jakarta Sans", "sans-serif"],
        poppins: ["Outfit", "sans-serif"],
        inter: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
