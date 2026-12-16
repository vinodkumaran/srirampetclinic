/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f2f9f4',
          100: '#e0f1e7',
          200: '#c2e3d1',
          300: '#96cdae',
          400: '#67af88',
          500: '#47926d',
          600: '#367557',
          700: '#2d5e47',
          800: '#264b3a',
          900: '#203e31',
          950: '#12241c',
        },
        cream: {
          50: '#fdfaf5',
          100: '#faf3e8',
          200: '#f3e5cd',
          300: '#e9d1a8',
        },
        accent: {
          400: '#f2a541',
          500: '#e8921c',
          600: '#c97410',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,36,28,0.06), 0 8px 24px rgba(18,36,28,0.08)',
        lift: '0 2px 4px rgba(18,36,28,0.08), 0 16px 40px rgba(18,36,28,0.14)',
      },
    },
  },
  plugins: [],
};
