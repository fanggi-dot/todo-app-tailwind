/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        booth: {
          bg: '#1B1F3B',       // deep indigo-navy, the "booth" backdrop
          bg2: '#242A4D',      // slightly lighter panel indigo
        },
        stub: {
          paper: '#F3EFE3',    // ticket stub paper
          paperDark: '#E7E1D0' // shadowed stub edge
        },
        stamp: {
          red: '#B33F3F',      // "REDEEMED" stamp / delete accent
          gold: '#C99A3A',     // ticket thread / counter accent
        },
        ink: {
          DEFAULT: '#211D1A',  // near-black ink on paper
          soft: '#6B6558',     // muted meta text on paper
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        stamp: ['"Special Elite"', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'perforation': 'radial-gradient(circle, #1B1F3B 3px, transparent 3px)',
      },
    },
  },
  plugins: [],
}
