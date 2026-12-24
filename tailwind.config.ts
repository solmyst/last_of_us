import type { Config } from "tailwindcss";

// color-mix keeps opacity modifiers (bg-accent/10) working on CSS-variable colours.
const token = (name: string) =>
  `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": token("bg-base"),
        "bg-surface": token("bg-surface"),
        "bg-elevated": token("bg-elevated"),
        "border-subtle": token("border-subtle"),
        "border-default": token("border-default"),
        "border-strong": token("border-strong"),
        "text-primary": token("text-primary"),
        "text-secondary": token("text-secondary"),
        "text-tertiary": token("text-tertiary"),
        accent: token("accent"),
        "pm-accent": token("pm-accent"),
        // DEFAULT keeps Tailwind's own green-500 / amber-500 shades available.
        green: { DEFAULT: token("green") },
        amber: { DEFAULT: token("amber") },
      },
      borderColor: { DEFAULT: "var(--border-default)" },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
