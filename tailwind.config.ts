import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "#fbf8f2",
        ink: "#1f2937",
        sky: "#dff3ff",
        mint: "#dff7ec",
        coral: "#ffd9cc",
        gold: "#ffe9b8",
        brand: {
          50: "#eff8ff",
          100: "#dcefff",
          200: "#bfe0ff",
          300: "#8cc9ff",
          400: "#52a9ff",
          500: "#2486f5",
          600: "#1667d6",
          700: "#1452ad",
          800: "#17458d",
          900: "#1a3b73"
        }
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(36, 134, 245, 0.35)",
        card: "0 14px 40px -22px rgba(15, 23, 42, 0.18)"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at top left, rgba(82, 169, 255, 0.28), transparent 35%), radial-gradient(circle at 80% 20%, rgba(255, 217, 204, 0.45), transparent 22%), linear-gradient(135deg, #fbf8f2 0%, #f4fbff 48%, #ffffff 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease-out both",
        "pulse-soft": "pulseSoft 2.4s ease-in-out infinite"
      }
    }
  },
  plugins: [],
};

export default config;
