/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
        },
        ink: {
          900: '#0f172a',
        },
      },
      boxShadow: {
        soft: '0 24px 60px -32px rgba(15, 23, 42, 0.3)',
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(circle at top left, rgba(191, 219, 254, 0.85), transparent 32%), radial-gradient(circle at bottom right, rgba(186, 230, 253, 0.75), transparent 38%), linear-gradient(135deg, #ffffff 0%, #eff6ff 45%, #f8fafc 100%)',
      },
    },
  },
  plugins: [],
};
