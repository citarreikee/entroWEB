/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  corePlugins: {
    container: false, // Disable Tailwind's default container
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Google Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        'google-blue': '#4285f4',
        'google-dark': '#1a1a1a',
      },
    },
  },
  plugins: [],
}
