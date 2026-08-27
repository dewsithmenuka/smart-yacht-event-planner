/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './resources/js/**/*.jsx',
    './resources/views/**/*.blade.php',
  ],
  theme: {
    extend: {
      colors: {
        // Palette taken directly from the provided UI mockups.
        navy: {
          950: '#0E1730',
          900: '#142248',
          800: '#1B2A56',
          700: '#232F5E',
        },
        indigo: {
          600: '#3D3F94',
          700: '#33356F',
        },
        lavender: {
          50: '#F3F4FC',
          100: '#EEF1FB',
        },
        amber: {
          500: '#F5A623',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(20, 34, 72, 0.25)',
      },
    },
  },
  plugins: [],
};
