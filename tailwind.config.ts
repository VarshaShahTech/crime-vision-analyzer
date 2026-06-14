import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#060610",
          card: "#0d1117",
          elevated: "#111827",
        },
        border: {
          dim: "#1c2432",
          glow: "#2d3748",
        },
        risk: {
          critical: "#ef4444",
          high: "#f97316",
          medium: "#f59e0b",
          low: "#10b981",
          minimal: "#3b82f6",
        },
      },
      animation: {
        scan: "scan 2.5s linear infinite",
        pulse_slow: "pulse 3s ease-in-out infinite",
        flicker: "flicker 0.15s infinite",
        "border-glow": "border-glow 2s ease-in-out infinite",
      },
      keyframes: {
        scan: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "border-glow": {
          "0%, 100%": { "box-shadow": "0 0 5px rgba(239,68,68,0.3)" },
          "50%": { "box-shadow": "0 0 20px rgba(239,68,68,0.6)" },
        },
      },
      fontFamily: {
        mono: ["'Courier New'", "Courier", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
