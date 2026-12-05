/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0F2218',
          900: '#1B3B2B',
          800: '#244C38',
          700: '#2E6047',
          100: '#E5EDE8',
          50: '#F2F6F3',
        },
        stone: {
          50: '#F7F5F0',
          100: '#EFECE6',
          200: '#DFD9CE',
          300: '#C9C0B1',
        },
        terracotta: {
          600: '#B85D3B',
          700: '#9A4B2E',
          100: '#F7EAE4',
        },
        charcoal: '#1F2421',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
