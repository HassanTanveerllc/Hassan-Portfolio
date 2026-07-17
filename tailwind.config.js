/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:  "#F0EDE8",
        dark:   "#0C0C0C",
        card:   "#141414",
        border: "rgba(240,237,232,0.08)",
        muted:  "#555555",
        accent: "#C9A84C",
      },
      fontFamily: {
        serif:    ["DM Serif Display", "serif"],
        italiana: ["Italiana", "serif"],
        sans:     ["DM Sans", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.3em",
        widest3: "0.4em",
      },
    },
  },
  plugins: [],
}
