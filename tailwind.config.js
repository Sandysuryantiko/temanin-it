/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#10243E", soft: "#17345A" },
        amber: { DEFAULT: "#FFB000", dark: "#E09A00", ink: "#9A5B00" },
        cream: "#FFF1CF",
        paper: "#FFFBF3",
        slate2: "#46566E",
        sky2: "#C9D6EA",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatalt: {
          "0%,100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(12px) rotate(2deg)" },
        },
        blob: {
          "0%,100%": { borderRadius: "60% 40% 55% 45% / 55% 45% 60% 40%" },
          "50%": { borderRadius: "42% 58% 40% 60% / 60% 42% 58% 40%" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulsering: {
          "0%": { boxShadow: "0 0 0 0 rgba(255,176,0,.55)" },
          "100%": { boxShadow: "0 0 0 18px rgba(255,176,0,0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-alt": "floatalt 7s ease-in-out infinite",
        blob: "blob 12s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        pulsering: "pulsering 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
