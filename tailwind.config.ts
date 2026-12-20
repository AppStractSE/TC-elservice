import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--primary-color) / <alpha-value>)",
        secondary: "rgb(var(--secondary-color) / <alpha-value>)",
        background: "rgb(var(--background-color) / <alpha-value>)",
        foreground: "rgb(var(--foreground-color) / <alpha-value>)",
        // Varumärkescyan, samma som E:et i loggan. Används som yta/markering.
        accent: "rgb(var(--accent-color) / <alpha-value>)",
        // Mörkare cyan för text och fokus på ljus bakgrund (kontrast ≥ 4.5:1).
        "accent-ink": "rgb(var(--accent-ink-color) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "Arial", "Helvetica", "sans-serif"],
      },
      maxWidth: {
        page: "var(--max-page-width)",
        prose: "62ch",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
} satisfies Config;
