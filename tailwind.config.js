/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0f172a',
        'secondary': '#1e293b',
        'accent': '#eab308',
        'bg-light': '#f8fafc',
      },
      fontFamily: {
        'sans': ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}