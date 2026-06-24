/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A0E1A',
          800: '#111827',
          700: '#1F2937'
        }
      }
    },
  },
  plugins: [],
}
