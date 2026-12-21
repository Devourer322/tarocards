import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1280px",
      },
    },
    extend: {
      screens: {
        /** 72rem = 1152px — Get Started в header (оригинал min-[72rem]) */
        "header-cta": "1152px",
        "logo-text": "360px",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        cosmic: {
          base: "#050010",
          gold: "#D4A574",
          goldDark: "#B8863C",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        accent: ["var(--font-playfair)", "Georgia", "serif"],
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "star-twinkle": {
          "0%, 100%": { opacity: "var(--min-opacity, 0.25)" },
          "50%": { opacity: "0.65" },
        },
        "constellation-fold": {
          "0%": {
            transform:
              "translate(var(--fold-x, 0), var(--fold-y, 0)) scale(0.15)",
            opacity: "0",
          },
          "100%": {
            transform: "translate(0, 0) scale(1)",
            opacity: "1",
          },
        },
        "constellation-line": {
          "0%": {
            strokeDashoffset: "100",
            opacity: "0",
          },
          "100%": {
            strokeDashoffset: "0",
            opacity: "0.55",
          },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        "star-twinkle": "star-twinkle 4s ease-in-out infinite",
        "constellation-fold": "constellation-fold 0.55s ease-out forwards",
        "constellation-line": "constellation-line 0.45s ease-out forwards",
      },
    },
  },
  plugins: [],
} satisfies Config;