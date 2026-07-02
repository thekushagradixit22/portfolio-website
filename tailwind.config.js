/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // ---------------------------------------------------------------
      // DESIGN TOKENS
      // Change these values to re-theme the entire site from one place.
      // ---------------------------------------------------------------
      colors: {
        // Near-black navy — used for the darkest text and dark sections
        ink: "#0B1120",
        // Primary accent — sharp, trustworthy blue (buttons, links, highlights)
        accent: {
          DEFAULT: "#2563EB",
          dark: "#1D4ED8",
          light: "#60A5FA",
        },
        // Secondary accent — used sparingly for tags / code-style details
        signal: {
          DEFAULT: "#0D9488",
          light: "#14B8A6",
        },
      },
      fontFamily: {
        // Display / body face
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        // Used for eyebrows, tags, stats, code-like labels — reinforces the
        // "engineer" identity without resorting to flashy visuals.
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15,23,42,0.04), 0 8px 24px -8px rgba(15,23,42,0.08)",
        "card-hover": "0 4px 12px 0 rgba(15,23,42,0.06), 0 16px 32px -12px rgba(37,99,235,0.18)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
        fadeUp: {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1.1s step-start infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
