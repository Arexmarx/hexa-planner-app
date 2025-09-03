/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",   // App Router
    "./pages/**/*.{js,ts,jsx,tsx}", // Pages Router
    "./components/**/*.{js,ts,jsx,tsx}", // Components
    "./src/**/*.{js,ts,jsx,tsx}",   // Nếu bạn dùng thư mục src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

