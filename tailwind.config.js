/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#030406',
        surface: '#080A0F',
        card: '#0C0F16',
        accentPurple: '#A855F7',
        accentBlue: '#6366F1',
        accentCyan: '#22D3EE',
        textPrimary: '#F8FAFC',
        textSecondary: '#9CA3AF',
      },
      fontFamily: {
        display: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        tech: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
