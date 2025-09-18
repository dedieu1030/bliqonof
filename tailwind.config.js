/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Design System 4pt Grid
      spacing: {
        '1': '4px',   // 4pt
        '2': '8px',   // 8pt
        '3': '12px',  // 12pt
        '4': '16px',  // 16pt
        '5': '20px',  // 20pt
        '6': '24px',  // 24pt
        '7': '28px',  // 28pt
        '8': '32px',  // 32pt
        '9': '36px',  // 36pt
        '10': '40px', // 40pt
        '12': '48px', // 48pt
        '16': '64px', // 64pt
        '20': '80px', // 80pt
        '24': '96px', // 96pt
      },
      // Typography System
      fontSize: {
        'xs': ['12px', { lineHeight: '16px', letterSpacing: '0.01em' }],     // Labels
        'sm': ['14px', { lineHeight: '20px', letterSpacing: '0em' }],       // Body Text
        'base': ['16px', { lineHeight: '24px', letterSpacing: '0em' }],     // Body Text
        'lg': ['18px', { lineHeight: '26px', letterSpacing: '-0.01em' }],   // Subheadings
        'xl': ['20px', { lineHeight: '28px', letterSpacing: '-0.01em' }],   // Headlines
        '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],  // Headlines
        '3xl': ['28px', { lineHeight: '36px', letterSpacing: '-0.02em' }],  // Headlines
        '4xl': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em' }],  // Headlines
      },
      // Color System
      colors: {
        // Neutral Palette
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        // Primary Blue
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Success Green
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Warning Orange
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        // Error Red
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        }
      },
      // Border Radius
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
        'full': '9999px',
      },
      // Shadows
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
}