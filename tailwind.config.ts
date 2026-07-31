import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "#111113",
        border: {
          DEFAULT: "#1f1f23",
          hover: "#3f3f46",
        },
        accent: {
          DEFAULT: "#3b82f6",
          dim: "#1d4ed8",
          glow: "rgba(59,130,246,0.12)",
        },
        zinc: {
          950: "#09090b",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        display: ["clamp(2.5rem,7vw,5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "700" }],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(59,130,246,0.1)",
        "glow-sm": "0 0 20px rgba(59,130,246,0.08)",
        card: "0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.3)",
      },
      backgroundImage: {
        "gradient-accent": "linear-gradient(135deg, #6366f1, #3b82f6)",
        "gradient-dark": "linear-gradient(180deg, #09090b 0%, #111113 100%)",
        "hero-grid":
          "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 60%), linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
      },
      backgroundSize: {
        "hero-grid": "100% 100%, 80px 80px, 80px 80px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
