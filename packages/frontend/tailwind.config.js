/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#f8fafc",
        surface: "#ffffff",
        text: {
          primary: "#0f172a",
          secondary: "#475569",
        },
        border: "#e2e8f0",
        accent: "#2563eb",
        danger: "#dc2626",
        success: "#16a34a",
        warning: "#d97706",
      },
    },
  },
  plugins: [],
};
