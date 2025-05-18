const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    "node_modules/preline/dist/*.js",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary-main": "#5604A9",
        "primary-ultra-light": "#E6D5F6",
        "primary-light": "#D2ABF7",
        "primary-light-2": "#DCD2FF",
        "primary-dark": "#5604A9",
        "primary-ultra-dark": "#422B74",
        "secondary-main": "#FD9F47",
        "secondary-ultra-light": "#FFD0A4",
        "secondary-light": "#FFC186",
        "secondary-dark": "#EA882D",
        "secondary-ultra-dark": "#DA8231",
        placeholder: "#9ca3af",
        "gray-dark": "#303032",
        "gray-light": "#707EAE",
        "gray-light-2": "#F3F4F6",
      },
      screens: {
        ...defaultTheme.screens,
        "2xsm": "375px",
        xsm: "425px",
        "3xl": "2000px",
      },
      borderColor: {
        ...defaultTheme.borderColor,
        light: "#D0D5D7",
      },
      boxShadow: {
        ...defaultTheme.boxShadow,
        default: "0px 8px 13px -3px rgba(0, 0, 0, 0.07)",
        card: "0px 1px 3px rgba(0, 0, 0, 0.12)",
        "card-2": "0px 1px 2px rgba(0, 0, 0, 0.05)",
        switcher:
          "0px 2px 4px rgba(0, 0, 0, 0.2), inset 0px 2px 2px #FFFFFF, inset 0px -1px 1px rgba(0, 0, 0, 0.1)",
        "switch-1": "0px 0px 5px rgba(0, 0, 0, 0.15)",
        1: "0px 1px 3px rgba(0, 0, 0, 0.08)",
        2: "0px 1px 4px rgba(0, 0, 0, 0.12)",
        3: "0px 1px 5px rgba(0, 0, 0, 0.14)",
        4: "0px 4px 10px rgba(0, 0, 0, 0.12)",
        5: "0px 1px 1px rgba(0, 0, 0, 0.15)",
        6: "0px 3px 15px rgba(0, 0, 0, 0.1)",
        7: "-5px 0 0 #313D4A, 5px 0 0 #313D4A",
        8: "1px 0 0 #313D4A, -1px 0 0 #313D4A, 0 1px 0 #313D4A, 0 -1px 0 #313D4A, 0 3px 13px rgb(0 0 0 / 8%)",
        9: "-2px 1px 20px 1px rgba(0, 0, 0, 0.2)",
      },
      zIndex: {
        999999: "999999",
        99999: "99999",
        9999: "9999",
        999: "999",
        99: "99",
        9: "9",
        1: "1",
      },
      transitionProperty: { width: "width", stroke: "stroke" },
      keyframes: {
        rotating: {
          "0%, 100%": { transform: "rotate(360deg)" },
          "50%": { transform: "rotate(0deg)" },
        },
      },
      animation: {
        "ping-once": "ping 5s cubic-bezier(0, 0, 0.2, 1)",
        rotating: "rotating 30s linear infinite",
        "spin-1.5": "spin 1.5s linear infinite",
        "spin-2": "spin 2s linear infinite",
        "spin-3": "spin 3s linear infinite",
      },
    },
  },
  plugins: [require("preline/plugin"), require("@tailwindcss/line-clamp")],
};
