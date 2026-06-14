/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17251F",
        brand: {
          50: "#F0F5F1",
          100: "#DCE9DF",
          200: "#BED5C3",
          300: "#97B99F",
          400: "#6E9A79",
          500: "#4E7D5B",
          600: "#3B6648",
          700: "#31523B",
          800: "#294332",
          900: "#23382B"
        },
        accent: "#D76B4D"
      },
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        editorial: ["DM Serif Display", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 20px 50px -24px rgba(23, 78, 137, 0.28)",
        card: "0 10px 35px -18px rgba(16, 33, 61, 0.2)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
