/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#f5e5c9',
          DEFAULT: '#d4af37',
          dark: '#aa7c11',
          goldish: '#e5c158',
          hover: '#c5a028',
          muted: '#8e794b',
        },
        luxury: {
          bg: '#08080a',
          card: '#121216',
          border: '#2c271e',
          text: '#f3e5ab',
          darktext: '#a3a3a8',
          cardHover: '#1c1c22',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #aa7c11 0%, #d4af37 50%, #f5e5c9 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0f0f12 0%, #060608 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(26, 26, 31, 0.7) 0%, rgba(12, 12, 14, 0.8) 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 15px rgba(212, 175, 55, 0.15)',
        'gold-glow-strong': '0 0 25px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
}
