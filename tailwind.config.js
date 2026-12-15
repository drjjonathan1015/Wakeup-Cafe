/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: "#6F4E37",
        cream: "#F5EFE6",
        chocolate: "#3E2723",
        mocha: "#C8956C",
        espresso: "#231008",
      },
      fontFamily: {
        display: ['"Lora"', 'Georgia', 'serif'],
        body: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}