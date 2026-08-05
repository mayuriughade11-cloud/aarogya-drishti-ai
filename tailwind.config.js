export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6f4',
          100: '#d8ede7',
          200: '#b7dfd5',
          300: '#8ec9b8',
          400: '#54ac92',
          500: '#2f8c73',
          600: '#206f5a',
          700: '#1b5946',
          800: '#184a3d',
          900: '#153f34'
        },
        warning: '#f59e0b',
        danger: '#dc2626',
        info: '#2563eb'
      },
      boxShadow: {
        soft: '0 15px 30px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
