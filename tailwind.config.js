/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        panel: '#121B2E',
        panel2: '#182338',
        paper: '#EEF1F5',
        amber: '#FFB020',
        teal: '#34D0BA',
        line: '#28324A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at 20% 20%, rgba(52,208,186,0.10), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,176,32,0.08), transparent 40%)',
      },
    },
  },
  plugins: [],
}
