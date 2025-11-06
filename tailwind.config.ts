import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066b3',
        secondary: '#e0e7ff',
        silver: '#f5f7fa'
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        card: '0 12px 30px rgba(0, 28, 61, 0.12)'
      },
      backgroundImage: {
        'hero-pattern':
          'linear-gradient(135deg, rgba(0,102,179,0.8) 0%, rgba(255,255,255,0.1) 100%), url("https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=80")'
      }
    }
  },
  plugins: []
};

export default config;
