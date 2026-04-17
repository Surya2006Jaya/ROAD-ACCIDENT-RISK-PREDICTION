import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        neon: {
          blue: "#00f3ff",
          purple: "#9d4edd",
          pink: "#ff007f",
        },
        dark: {
          100: "#1e1e2d",
          200: "#151521",
          300: "#0f0f16",
        }
      },
    },
  },
  plugins: [],
};
export default config;
