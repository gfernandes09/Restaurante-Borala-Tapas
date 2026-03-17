import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F6F0E4",
          dark: "#F5F2EC",
          light: "#FFFFFF",
        },
        cobalt: {
          DEFAULT: "#003366",
          light: "#1A4D80",
          dark: "#00244D",
        },
        terracotta: {
          DEFAULT: "#C4623A",
          light: "#D4805E",
          dark: "#A04E2C",
        },
        gold: {
          DEFAULT: "#C5A572",
          light: "#D9C49E",
          dark: "#A68B5B",
        },
        ink: {
          DEFAULT: "#1A1A1A",
          light: "#3D3D3D",
          muted: "#8A8578",
          faint: "#B8B0A2",
        },
      },
      fontFamily: {
        serif: ["var(--font-bodoni)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-tenor)", "Work Sans", "system-ui", "sans-serif"],
        manifesto: ["var(--font-bodoni)", "Cormorant Garamond", "serif"],
      },
      borderRadius: {
        blob: "120px",
        pill: "9999px",
      },
      animation: {
        "spin-slow": "spin 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;

