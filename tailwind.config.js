/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        dub: {
          bg: '#0d0d0d',
          surface: '#141414',
          border: '#222',
          gold: '#e8a64e',
          red: '#e84e4e',
          green: '#4ee8a6',
          blue: '#4ea6e8',
          purple: '#a64ee8',
          accent: '#e8a64e',
          muted: '#666',
          text: '#ccc'
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: []
};
