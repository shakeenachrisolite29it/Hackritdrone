/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"]
      },

      colors: {
        "cyber-black": "#03060f",
        "cyber-dark": "#070c1b",
        "cyber-blue": "#00f0ff",
        "cyber-blue-dark": "#004d61",
        "cyber-green": "#00ff66",
        "cyber-green-dark": "#006622",
        "cyber-red": "#ff0055",
        "cyber-orange": "#ffaa00",
        "cyber-gray": "#1e293b"
      },

      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-fast": "pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        scanline: "scanline 8s linear infinite",
        radar: "radar 4s linear infinite"
      },

      keyframes: {
        scanline: {
          "0%": {
            transform: "translateY(-100%)"
          },
          "100%": {
            transform: "translateY(100%)"
          }
        },

        radar: {
          "0%": {
            transform: "rotate(0deg)"
          },
          "100%": {
            transform: "rotate(360deg)"
          }
        }
      }
    }
  },

  plugins: []
};
