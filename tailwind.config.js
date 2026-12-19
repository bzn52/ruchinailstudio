/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: '#300206', // primary burgundy
          deep: '#1c0103', // near-black burgundy
          rich: '#4a0a10', // raised-card burgundy
        },
        cream: {
          DEFAULT: '#F0DDCB',
          dim: 'rgba(240,221,203,0.6)',
          faint: 'rgba(240,221,203,0.2)',
          ghost: 'rgba(240,221,203,0.1)',
        },
        ink: '#1c0103', // burgundy text on cream sections
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.3em',
      },
      backgroundImage: {
        'glow-radial':
          'radial-gradient(ellipse at center, rgba(74,10,16,0.55) 0%, rgba(48,2,6,0.25) 40%, transparent 70%)',
        'cream-fade':
          'linear-gradient(to bottom, rgba(240,221,203,0.06), rgba(240,221,203,0.02))',
      },
    },
  },
  plugins: [],
};
