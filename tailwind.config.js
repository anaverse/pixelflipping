/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          yellow: '#FFE943',
          yellowDark: '#FDD835',
          black: '#000000',
          white: '#FFFFFF',
          gray: '#1E1E1E',
        },
        accent: '#FFE943',
      },
      boxShadow: {
        pixel: '2px 2px 0 #000000',
        pixelHover: '4px 4px 0 #000000',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
