/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        centralis: {
          blue: '#0052cc',
          navy: '#091e42',
          gold: '#cda851',
          light: '#f4f5f7'
        }
      }
    }
  },
  plugins: []
};
