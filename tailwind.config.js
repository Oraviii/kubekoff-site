/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tech: {
          base: '#08111F',
          section: '#0D1630',
          text: '#F8FAFC',
          muted: '#94A3B8',
          blue: '#3B82F6',
          violet: '#8B5CF6',
          cyan: '#22D3EE',
        },
      },
      fontFamily: {
        // Делаем Montserrat основным шрифтом сайта
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
