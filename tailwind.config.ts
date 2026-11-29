import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1600px",
      },
    },
    extend: {
      fontFamily: {
        // Per-theme fonts (set in src/index.css); default Space Grotesk
        grotesk: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backdropBlur: {
        glass: '16px',
      },
      /* All colors resolve to per-theme CSS variables (RGB triplets) defined
         in src/index.css under [data-theme="..."].
         `white` = theme ink (foreground), `black` = theme paper (background),
         so existing text-white/60, bg-black, etc. follow the active theme. */
      colors: {
        white: "rgb(var(--c-ink) / <alpha-value>)",
        black: "rgb(var(--c-paper) / <alpha-value>)",
        obsidian: "rgb(var(--c-surface) / <alpha-value>)",
        lime: "rgb(var(--c-accent) / <alpha-value>)",
        accent2: "rgb(var(--c-accent-2) / <alpha-value>)",
        "on-accent": "rgb(var(--c-on-accent) / <alpha-value>)",
        border: "rgb(var(--c-ink) / 0.1)",
        input: "rgb(var(--c-ink) / 0.1)",
        ring: "rgb(var(--c-accent) / <alpha-value>)",
        background: "rgb(var(--c-paper) / <alpha-value>)",
        foreground: "rgb(var(--c-ink) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          foreground: "rgb(var(--c-paper) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--c-accent-2) / <alpha-value>)",
          foreground: "rgb(var(--c-paper) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(0 84% 60%)",
          foreground: "hsl(0 0% 98%)",
        },
        muted: {
          DEFAULT: "rgb(var(--c-surface) / <alpha-value>)",
          foreground: "rgb(var(--c-ink) / 0.6)",
        },
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          foreground: "rgb(var(--c-paper) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "rgb(var(--c-surface) / <alpha-value>)",
          foreground: "rgb(var(--c-ink) / <alpha-value>)",
        },
        card: {
          DEFAULT: "rgb(var(--c-surface) / <alpha-value>)",
          foreground: "rgb(var(--c-ink) / <alpha-value>)",
        },
      },
      borderRadius: {
        // Per-theme radii (src/index.css)
        card: "var(--r-card)",
        "card-sm": "var(--r-card-sm)",
        shell: "var(--r-shell)",
        footer: "var(--r-footer)",
        lg: "var(--radius)",
        md: "1.5rem",
        sm: "1rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
