/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#04070D',
          900: '#070B12', // Background
          850: '#0B111D',
          800: '#0F172A', // Cards
          700: '#1E293B', // Borders
          600: '#334155',
          500: '#475569'
        },
        cyan: {
          accent: '#06B6D4',
          glow: 'rgba(6, 182, 212, 0.2)'
        },
        teal: {
          strategic: '#14B8A6'
        },
        amber: {
          gaming: '#F59E0B'
        },
        violet: {
          ai: '#8B5CF6'
        },
        emerald: {
          verified: '#10B981'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(6, 182, 212, 0.15)' },
          '100%': { boxShadow: '0 0 25px rgba(6, 182, 212, 0.4)' }
        }
      }
    },
  },
  plugins: [],
}
