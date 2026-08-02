/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0b1326',
        surface: {
          DEFAULT: '#0b1326',
          dim: '#0b1326',
          bright: '#31394d',
          lowest: '#060e20',
          low: '#131b2e',
          container: '#171f33',
          high: '#222a3d',
          highest: '#2d3449',
          variant: '#2d3449',
        },
        primary: {
          DEFAULT: '#b4c5ff',
          container: '#2563eb',
          fixed: '#dbe1ff',
          dim: '#b4c5ff',
        },
        secondary: {
          DEFAULT: '#4cd7f6',
          container: '#03b5d3',
        },
        tertiary: {
          DEFAULT: '#4ae176',
          container: '#007e37',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#93000a',
        },
        on: {
          background: '#dae2fd',
          surface: '#dae2fd',
          surfaceVariant: '#c3c6d7',
          primary: '#002a78',
          primaryContainer: '#eeefff',
        },
        outline: {
          DEFAULT: '#8d90a0',
          variant: '#434655',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '0.5rem',
        'md': '0.75rem',
        'lg': '1rem',
        'xl': '1.5rem',
      },
      backdropBlur: {
        xs: '2px',
        glass: '20px',
      }
    },
  },
  plugins: [],
}
