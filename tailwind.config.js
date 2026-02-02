/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Audiovisual/Media industry colors
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d6fe',
          300: '#a5b8fc',
          400: '#8191f8',
          500: '#6366f1', // Main purple
          600: '#5145cd',
          700: '#4338a8',
          800: '#382f88',
          900: '#312a6c',
        },
        accent: {
          50: '#fff1f3',
          100: '#ffe1e6',
          200: '#ffc8d2',
          300: '#ffa1b3',
          400: '#ff6b8a',
          500: '#f83b65', // Vibrant pink
          600: '#e5183f',
          700: '#c11035',
          800: '#a01131',
          900: '#86132f',
        },
        dark: {
          50: '#f6f6f9',
          100: '#ececf2',
          200: '#d5d6e2',
          300: '#b1b3c8',
          400: '#878aa9',
          500: '#686c8e',
          600: '#535576',
          700: '#444560',
          800: '#1a1b2e', // Dark background
          900: '#0f0f1a', // Darker background
        },
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cal Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'waveform': 'waveform 1s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        waveform: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(1.5)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(99, 102, 241, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
