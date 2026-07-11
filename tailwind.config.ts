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
        background: "#FFF9F1",
        primary: "#3A2418", // Dark chocolate brown
        secondary: "#A96519", // Caramel
        accent: "#C99145", // Gold
        muted: "#6D3E20", // Medium brown
        border: "#EAD8C6", // Light border
        card: "#FFFFFF",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)"],
      },
    },
  },
  plugins: [],
};
export default config;
