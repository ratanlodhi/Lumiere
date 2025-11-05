/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F0EFEE',
        charcoal: '#050303',
        taupe: '#C9C1B6',
        gray: '#6E6D6D',
        brown: '#623620',
        copper: '#93634A',
        gold: '#B3925F',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
