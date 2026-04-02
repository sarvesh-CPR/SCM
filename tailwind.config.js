/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./scm/src/main/resources/templates/**/*.html",
    "./scm/src/main/resources/static/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  darkMode: "selector",
}