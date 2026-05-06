/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      lato: ["Lato", "sans-serif"],
      serif: ["Fraunces", "serif"],
      sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
      mono: ["IBM Plex Mono", "monospace"],
    },
    extend: {
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        xs: "340px",
        "3xl": "1700px",
      },
      colors: {
        custompurple: "#632EB7",
        ink: "#0E0F0C",
        ink2: "#1A1B17",
        ivory: "#F5F1EA",
        ivory2: "#EAE3D6",
        ivory3: "#D6CDB9",
        amber: "#D97706",
        amber2: "#B45309",
        rule: "#2A2B26",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".no-scrollbar::-webkit-scrollbar": {
          display: "none",
        },
        ".no-scrollbar": {
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        },
      });
    },
  ],
}
