import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#20242a",
        cream: "#faf7f1",
        linen: "#efe7db",
        coral: "#d96f5f",
        gold: "#b68a3d",
        sage: "#4f7a62"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(32,36,42,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
