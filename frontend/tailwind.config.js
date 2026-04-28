/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 50px rgba(15, 23, 42, 0.10)",
      },
      colors: {
        ink: "#111827",
        coral: "#f97316",
        sand: "#f5efe5",
        mist: "#dbeafe",
        pine: "#0f766e",
      },
    },
  },
  plugins: [],
};
