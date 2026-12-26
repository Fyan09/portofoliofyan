import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05070C",
        surface: "#0D1220",
        surface2: "#131A2B",
        line: "rgba(255,255,255,0.08)",
        ink: "#E8EEF5",
        muted: "#9AA7BD",
        accent: {
          DEFAULT: "#7AA2D6",
          soft: "rgba(122,162,214,0.15)",
        },
        ion: {
          DEFAULT: "#7AA2D6",
          soft: "rgba(122,162,214,0.15)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(122,162,214,0.25)",
        "glow-ion": "0 0 40px rgba(122,162,214,0.25)",
        glass: "0 8px 32px rgba(0,0,0,0.45)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        orbit: "orbit 20s linear infinite",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};
export default config;