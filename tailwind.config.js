/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1D4ED8',
          dark: '#1E40AF',
          soft: '#EFF6FF',
          'soft-dark': '#1E293B',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#0F172A',
        },
        canvas: {
          light: '#F8FAFC',
          dark: '#020617',
        },
      },
    },
  },
  plugins: [],
}