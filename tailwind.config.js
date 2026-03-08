/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A2540',
        secondary: '#1F2937',
        accent: '#FF7A18',
        background: '#F5F7FA',
        highlight: '#E5E7EB',
        steel: '#6B7280',
        'steel-dark': '#4B5563',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(10, 37, 64, 0.08), 0 2px 8px -2px rgba(10, 37, 64, 0.04)',
        'card-hover': '0 20px 40px -15px rgba(10, 37, 64, 0.15), 0 8px 16px -8px rgba(10, 37, 64, 0.08)',
        glow: '0 0 24px rgba(255, 122, 24, 0.35), 0 4px 12px rgba(255, 122, 24, 0.15)',
        nav: '0 4px 24px -4px rgba(0, 0, 0, 0.2)',
      },
      borderRadius: {
        'card': '0.5rem',
        'panel': '0.75rem',
      },
      fontSize: {
        'section': ['1.125rem', { lineHeight: '1.5' }],
        'section-lg': ['1.5rem', { lineHeight: '1.4' }],
        'display': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
