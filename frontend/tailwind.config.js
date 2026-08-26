export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#f1e6d0',
        ink: '#2b2318',
        crimson: '#8a1c1c',
        emerald: '#1c6f42',
        cipher: '#2d3748',
      },
      fontFamily: {
        serif: ['"Cinzel"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
