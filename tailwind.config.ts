import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B101B",
        carbon: "#111827",
        graphite: "#172033",
        steel: "#222E45",
        snow: "#121A2A",
        mist: "#162033",
        ice: "#1F2B42",
        ink: "#FFFFFF",
        slate: {
          ...colors.slate,
          body: "#E2E8F0",
          muted: "#B4C2D6",
        },
        precision: {
          DEFAULT: "#1A75FF",
          hover: "#3385FF",
          deep: "#2563EB",
          cyan: "#38BDF8",
          soft: "rgba(56, 189, 248, 0.14)",
        },
        hairline: "rgba(180, 198, 226, 0.2)",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "Geist",
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          '"SF Mono"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
        tight: "-0.02em",
      },
      boxShadow: {
        hairline: "0 0 0 1px rgba(180, 198, 226, 0.2)",
        "card-soft":
          "0 1px 0 rgba(255, 255, 255, 0.08) inset, 0 16px 40px -20px rgba(0, 0, 0, 0.72)",
        "card-hover":
          "0 1px 0 rgba(56, 189, 248, 0.35) inset, 0 24px 56px -18px rgba(26, 117, 255, 0.34), 0 0 0 1px rgba(56, 189, 248, 0.32)",
        "window-float":
          "0 1px 0 rgba(255, 255, 255, 0.12) inset, 0 36px 80px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(180, 198, 226, 0.22)",
        drawer: "-20px 0 60px -12px rgba(0, 0, 0, 0.75)",
      },
      backgroundImage: {
        "precision-glow":
          "radial-gradient(ellipse 65% 50% at 50% -10%, rgba(26, 117, 255, 0.28), transparent 72%)",
        "side-glow":
          "radial-gradient(circle at 80% 25%, rgba(56, 189, 248, 0.2), transparent 55%)",
        "metal-card":
          "linear-gradient(155deg, rgba(25, 35, 56, 0.94) 0%, rgba(16, 23, 38, 0.97) 100%)",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotateX(68deg) rotateZ(0deg)" },
          "100%": { transform: "rotateX(68deg) rotateZ(360deg)" },
        },
        "spin-reverse": {
          "0%": { transform: "rotateY(62deg) rotateZ(360deg)" },
          "100%": { transform: "rotateY(62deg) rotateZ(0deg)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 18s linear infinite",
        "spin-reverse": "spin-reverse 24s linear infinite",
        "float-soft": "float-soft 5.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
