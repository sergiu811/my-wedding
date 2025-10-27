/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest': {
          50: '#f3f6f4',
          100: '#e1e9e3',
          200: '#c3d4c7',
          300: '#9db5a4',
          400: '#6d8c76',
          500: '#4a6b54',
          600: '#3a5643',
          700: '#2d4435',
          800: '#253729',
          900: '#1e2e23',
        },
        'beige': {
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f5f1eb',
          300: '#ede7dd',
          400: '#e3d9c8',
          500: '#d4c4ad',
          600: '#b8a489',
          700: '#9a8670',
          800: '#7d6d5a',
          900: '#665a4a',
        },
        'gold': {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf0db',
          300: '#f5e3b8',
          400: '#eed089',
          500: '#d4a855',
          600: '#b8873d',
          700: '#9a6d2f',
          800: '#7d5728',
          900: '#664723',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Lato', 'sans-serif'],
        'script': ['Great Vibes', 'cursive'],
      },
    },
  },
  plugins: [],
}
