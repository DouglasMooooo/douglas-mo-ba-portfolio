import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b2447",
        teal: {
          50: "#effafa",
          100: "#d7f3f1",
          200: "#afe6e3",
          300: "#78d2d0",
          400: "#3bb6b7",
          500: "#1a999d",
          600: "#087f86",
          700: "#08666e",
          800: "#0b5259",
          900: "#0d454a",
          950: "#042e33",
        },
        sand: "#f5f8f9",
      },
      boxShadow: { soft: "0 18px 45px rgba(11, 36, 71, 0.08)" },
    },
  },
  plugins: [],
} satisfies Config;
