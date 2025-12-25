/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        keep: {
          bg: '#ffffff',
          sidebar: '#ffffff',
          hover: '#f1f3f4',
          active: '#feefc3',
          text: '#202124',
          gray: '#5f6368',
          border: '#e0e0e0',
          yellow: '#fbbc04', // Note color
        }
      }
    },
  },
  plugins: [],
}
