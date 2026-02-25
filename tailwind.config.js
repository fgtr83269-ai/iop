module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#ffffff',
        'secondary': '#f5f5f5',
        'accent': '#333333',
        'light': '#e8e8e8',
        'brand': '#5b9fd8',
      },
      fontFamily: {
        'arabic': ['Cairo', 'sans-serif'],
      },
      direction: ['rtl'],
    },
  },
  plugins: [],
}
