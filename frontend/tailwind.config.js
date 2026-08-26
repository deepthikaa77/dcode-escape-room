export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone:    '#e8e0d0',
        crypt:   '#0d0d0f',
        tomb:    '#13131a',
        vault:   '#1a1a24',
        specter: '#22222e',
        ghost:   '#39ff14',
        blood:   '#8b0000',
        gold:    '#c9a84c',
        fog:     '#2a2a3a',
      },
      fontFamily: {
        serif: ['"Cinzel"', 'serif'],
        sans:  ['"Inter"', 'sans-serif'],
        mono:  ['"Fira Code"', 'monospace'],
      },
      boxShadow: {
        ghost:  '0 0 20px rgba(57,255,20,0.25)',
        gold:   '0 0 20px rgba(201,168,76,0.3)',
        blood:  '0 0 20px rgba(139,0,0,0.4)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        fogDrift: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
        cryptPulse: {
          '0%,100%': { opacity: '0.4' },
          '50%':     { opacity: '1' },
        },
      },
      animation: {
        float:      'float 3s ease-in-out infinite',
        fogDrift:   'fogDrift 18s linear infinite',
        cryptPulse: 'cryptPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
