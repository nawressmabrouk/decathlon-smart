/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        decathlon: {
          blue: '#3643BA',
          electric: '#505EE2',
          dark: '#232E95',
          navy: '#0E1234',
          slate: '#161D56',
          sky: '#E5E7FB',
          mist: '#F4F5FE',
          amber: '#FFEA28',
          coral: '#FF5A5F',
          mint: '#3643BA',
        },
      },
      boxShadow: {
        glass: '0 18px 50px -15px rgba(14, 18, 52, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
        card: '0 20px 55px -18px rgba(54, 67, 186, 0.16), 0 4px 16px -4px rgba(14, 18, 52, 0.06)',
        glow: '0 0 0 1px rgba(54, 67, 186, 0.28), 0 24px 60px -15px rgba(54, 67, 186, 0.34)',
        tech: '0 26px 65px -18px rgba(54, 67, 186, 0.28)',
      },
    },
  },
  plugins: [],
};
