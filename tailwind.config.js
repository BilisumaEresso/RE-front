// ✅ Correct - ES Modules (Modern JavaScript)
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orange: {
          400: "#fb923c",
          500: "#f97316",
        },
        gray: {
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      borderColor: {
        "orange-400": "#fb923c",
        "orange-500": "#f97316",
        "gray-600": "#4b5563",
        "gray-700": "#374151",
      },
      opacity: {
        10: "0.1",
        20: "0.2",
        30: "0.3",
        40: "0.4",
        50: "0.5",
        60: "0.6",
        70: "0.7",
        80: "0.8",
        90: "0.9",
      },
    },
  },
  plugins: [],
};
