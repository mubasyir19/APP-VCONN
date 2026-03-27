/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx,mdx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#075F55',
        secondary: '#627C77',
        tertiary: '#7F442F',
        neutral: '#747876',
      },
    },
  },
  plugins: [],
};
