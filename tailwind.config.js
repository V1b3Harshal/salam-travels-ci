/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        moss: '#1B3580',
        clay: '#E8A500',
        cream: '#F4F8FF',
        charcoal: '#0C1A3D',
        sky: '#1E88E5',
        lime: '#3DAA5C',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      borderRadius: {
        card: '2rem',
        'card-lg': '3rem',
      },
    },
  },
  plugins: [],
}
