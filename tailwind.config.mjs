/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f1f7f4',
          100: '#dcebe3',
          200: '#bcd9c9',
          300: '#8fbfa6',
          400: '#5fa382',
          500: '#3f8866',
          600: '#2f6c51',
          700: '#275743',
          800: '#214637',
          900: '#1c3a2e',
        },
        ink: {
          DEFAULT: '#0f1a14',
          soft: '#42504a',
        },
        cream: '#f7f4ee',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      maxWidth: {
        prose: '70ch',
      },
    },
  },
  plugins: [],
};
