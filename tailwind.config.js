module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        factory: {
          bg: '#0A0A0F',
          surface: '#12121C',
          card: '#1A1A2E',
          border: '#2A2A3E',
          accent: '#4F8CFF',
          green: '#22C55E',
          amber: '#F59E0B',
          red: '#EF4444',
          purple: '#A855F7',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
};
