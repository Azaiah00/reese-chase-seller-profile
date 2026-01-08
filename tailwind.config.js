/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark Theme Color System for Reese Chase
        primary: {
          DEFAULT: '#000000', // Pure Black - main background
          hover: '#1a1a1a',   // Slightly lighter black for hover
          foreground: '#FFFFFF', // White text on primary
        },
        secondary: {
          DEFAULT: '#5682B1', // Steel Blue - main accent
          hover: '#4a72a1',   // Darker blue for hover
          foreground: '#FFFFFF', // White text on secondary
        },
        accent: {
          DEFAULT: '#739EC9', // Lighter Blue - secondary accent
          hover: '#6a8fb8',   // Slightly darker
          foreground: '#000000', // Black text on accent
        },
        tertiary: {
          DEFAULT: '#FFE8DB', // Peach/Cream - subtle highlights
          hover: '#ffddd0',   // Slightly darker
          foreground: '#000000', // Black text on tertiary
        },
        // Mapping old variable names for compatibility
        navy: '#000000',
        'navy-dark': '#000000',
        // Blue-based shadow colors (replacing pink/burgundy)
        blue: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#5682B1', // Primary accent
          600: '#739EC9', // Secondary accent
          700: '#4a72a1',
          800: '#3d5f8a',
          900: '#2d4a6b',
        },
        // Keep pink for backward compatibility but update to blue-based
        pink: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#5682B1',
          600: '#739EC9',
          700: '#4a72a1',
          800: '#3d5f8a',
          900: '#2d4a6b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '8xl': ['6rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        '9xl': ['8rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      boxShadow: {
        // Blue-based glow shadows for dark theme
        'pink-sm': '0 2px 4px rgba(86, 130, 177, 0.2)',
        'pink-md': '0 4px 6px rgba(86, 130, 177, 0.25)',
        'pink-lg': '0 10px 15px rgba(86, 130, 177, 0.3)',
        'pink-xl': '0 20px 25px rgba(86, 130, 177, 0.25)',
        'pink-2xl': '0 25px 50px rgba(86, 130, 177, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
        'glass-pink': '0 8px 32px rgba(86, 130, 177, 0.15)',
        'blue-sm': '0 2px 4px rgba(86, 130, 177, 0.2)',
        'blue-md': '0 4px 6px rgba(86, 130, 177, 0.25)',
        'blue-lg': '0 10px 15px rgba(86, 130, 177, 0.3)',
        'blue-xl': '0 20px 25px rgba(86, 130, 177, 0.25)',
        'blue-2xl': '0 25px 50px rgba(86, 130, 177, 0.3)',
      }
    },
  },
  plugins: [],
}
