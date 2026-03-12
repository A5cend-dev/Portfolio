import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
        orbitron: ["Orbitron", "monospace"],
      },
      colors: {
        "blue-primary": "#00d4ff",
        "blue-secondary": "#0096ff",
        "amber-primary": "#ffb800",
        "amber-secondary": "#ff9500",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -30px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.2)" },
        },
        morph: {
          "0%, 100%": { borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" },
          "50%": { borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%" },
        },
        rotate: {
          from: { transform: "translate(-50%, -50%) rotate(0deg)" },
          to: { transform: "translate(-50%, -50%) rotate(360deg)" },
        },
        floatTech: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        scrollDown: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0" },
          "50%": { transform: "translateY(15px)", opacity: "1" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "25%": { transform: "scale(1.2)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          from: { opacity: "0", transform: "translateX(-30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-50px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        float: "float 20s infinite ease-in-out",
        "float-delayed": "float 20s infinite ease-in-out 5s",
        "pulse-dot": "pulse 2s infinite",
        morph: "morph 8s ease-in-out infinite",
        rotate: "rotate 20s linear infinite",
        "float-tech": "floatTech 3s ease-in-out infinite",
        "float-tech-1": "floatTech 3s ease-in-out infinite 0s",
        "float-tech-2": "floatTech 3s ease-in-out infinite 1s",
        "float-tech-3": "floatTech 3s ease-in-out infinite 2s",
        "scroll-down": "scrollDown 2s infinite",
        shimmer: "shimmer 2s infinite",
        heartbeat: "heartbeat 1.5s infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out",
        "fade-in-left": "fadeInLeft 0.8s ease-out",
        "fade-in-right": "fadeInRight 0.8s ease-out",
        "slide-in-left": "slideInLeft 0.8s ease-out",
        "fade-in": "fadeIn 1s ease-out 1.5s both",
      },
    },
  },
  plugins: [],
};
export default config;
