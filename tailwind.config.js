/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#214e41',
          green: '#43806c',
        },
      },
      fontFamily: {
        heading: ['Roboto', 'sans-serif'],
        body: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
