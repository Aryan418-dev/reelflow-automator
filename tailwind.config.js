/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          500: '#f97316',
          600: '#ea580c',
        },
        amber: {
          500: '#f59e0b',
          600: '#d97706',
        }
      }
    },
  },
  darkMode: 'class',
  plugins: [],
}