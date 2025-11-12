import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Organic palette
        'sage': {
          50: '#f6f9f6',
          100: '#e8f0e8',
          200: '#d1e0d1',
          300: '#a8c4a8',
          400: '#7fa37f',
          500: '#5a8259',
          600: '#456845',
          700: '#375337',
          800: '#2d432d',
          900: '#253625',
        },
        'emerald-deep': '#064e3b',
        'wood': {
          light: '#deb887',
          dark: '#8b4513',
        },
        // Cyber accents
        'cyan-neon': '#00ffff',
        'cyan-glow': '#00e5ff',
        'matrix': '#00ff41',
        // Glass effects
        'glass': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.18)',
      },
      backgroundImage: {
        'organic-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #5a8259 50%, #00ffff 100%)',
        'cyber-mesh': 'radial-gradient(circle at 20% 80%, rgba(0, 255, 255, 0.1) 0%, transparent 50%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
        'display': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 255, 255, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 255, 255, 0.8)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
