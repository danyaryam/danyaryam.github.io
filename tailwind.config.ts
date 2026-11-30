import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 60% Dominant Canvas & Surfaces: Phantom Graphite
        phantom: {
          950: "#141518",
          900: "#1A1B20",
          850: "#202227", // The core #202227
          800: "#272A31",
          750: "#2E323A",
          700: "#373C45",
        },
        // 30% Secondary Structure & Text: Moonlit Silver
        moonlit: {
          50: "#FFFFFF",
          100: "#F1F3F5",
          200: "#E2E5E9",
          300: "#C7CBD1", // The core #C7CBD1
          400: "#9BA3AF",
          500: "#757E8D",
          600: "#545D6D",
        },
        // 10% Vibrant Accent: Plasma Cyan
        plasma: {
          DEFAULT: "#00E1FF", // The core #00E1FF
          glow: "rgba(0, 225, 255, 0.3)",
          dim: "rgba(0, 225, 255, 0.12)",
          hover: "#33E7FF",
          dark: "#00B6CC",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "plasma-sm": "0 0 15px rgba(0, 225, 255, 0.25)",
        "plasma-md": "0 0 25px rgba(0, 225, 255, 0.35)",
        "plasma-lg": "0 0 45px rgba(0, 225, 255, 0.25)",
        "card-dark": "0 10px 30px -10px rgba(10, 11, 14, 0.7)",
        "card-hover": "0 20px 40px -15px rgba(0, 225, 255, 0.12)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
