/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E81C24',
        surface: '#F9F8F5',
        line: '#d8d8d8',
        ink: '#1a1a1a',
        muted: '#5c5c5c',
      },
      fontFamily: {
        serif: ['"Roboto Slab"', 'Georgia', 'serif'],
        sans: ['"Roboto Slab"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '960px',
      },
      borderRadius: {
        ui: '10px',
      },
      keyframes: {
        popIn: {
          '0%': { opacity: '0.65', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1.03)' },
        },
      },
      animation: {
        'pop-in': 'popIn 240ms ease',
      },
    },
  },
  plugins: [],
};
