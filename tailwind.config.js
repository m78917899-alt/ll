/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#1a0509',
          900: '#230810',
          800: '#2f0c17',
          700: '#3d1220',
        },
        neon: {
          pink: '#ff3d8a',
          light: '#ff8fc0',
          soft: '#ffd6e8',
        },
      },
      fontFamily: {
        display: ['"Aref Ruqaa"', 'serif'],
        body: ['"Tajawal"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(255, 61, 138, 0.55), 0 0 60px rgba(255, 61, 138, 0.25)',
        'glow-lg': '0 0 40px rgba(255, 61, 138, 0.6), 0 0 90px rgba(255, 61, 138, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pulseSoft: 'pulseSoft 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
