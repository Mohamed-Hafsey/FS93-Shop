import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#08090b",
        graphite: "#12151a",
        frost: "#f4f7fb",
        steel: "#9aa4b2",
        accent: "#69a7ff",
        gold: "#d8b86a"
      },
      boxShadow: {
        glow: "0 0 60px rgba(105, 167, 255, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
