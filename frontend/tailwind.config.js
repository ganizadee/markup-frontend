/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        bg:      '#050508',
        surface: '#0d0d14',
        card:    '#111118',
        accent:  '#6c63ff',
        accent2: '#ff6b6b',
        accent3: '#00d9a3',
        muted:   '#7a7a9a',
      },
    },
  },
  plugins: [],
};
