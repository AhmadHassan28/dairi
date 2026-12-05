import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "pail-blue": { DEFAULT: "#1B2AA8", deep: "#121C80" },
        "honey-gold": "#F59E0B",
        "ghee-amber": "#B45309",
        "vanilla-cream": "#FFF3DC",
        canvas: "#FBF8F3",
        surface: "#FFFFFF",
        ink: { DEFAULT: "#1F2433", muted: "#5B6070" },
        "meadow-green": "#15803D",
        "butter-tint": "#FEF3C7",
        danger: "#B91C1C",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        ui: ["var(--font-ui)"],
      },
    },
  },
};

export default config;
