import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0E2747", stamp: "#C23B2E", sky: "#EAF1F8", line: "#D5DEE8", mute: "#5B6B80", ocean: "#1D5FA8" },
      fontFamily: { display: ["var(--font-display)", "sans-serif"] },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        rise: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-fast": "float 1.4s ease-in-out infinite",
        rise: "rise .8s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
