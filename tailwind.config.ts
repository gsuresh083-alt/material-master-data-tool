import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#101418",
          900: "#18212a",
          800: "#23303b",
          700: "#354654"
        },
        steel: {
          50: "#f4f7f8",
          100: "#e7ecef",
          200: "#ccd7dd",
          500: "#607783",
          700: "#3d4f59"
        },
        signal: {
          500: "#0f9f83",
          600: "#0b806a"
        },
        amber: {
          500: "#d88a11"
        }
      },
      boxShadow: {
        panel: "0 1px 2px rgba(16, 20, 24, 0.06), 0 10px 24px rgba(16, 20, 24, 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
