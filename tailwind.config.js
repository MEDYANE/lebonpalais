/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Black & Red Palette
        // Black variations
        black: '#000000',
        'black-dark': '#0a0a0a',
        'black-light': '#1a1a1a',
        'black-lighter': '#2a2a2a',
        charcoal: '#1a1a1a',
        
        // Red variations
        red: '#DC143C',
        'red-dark': '#8B0000',
        'red-darker': '#5a0000',
        'red-light': '#FF1744',
        'red-lighter': '#FF6B6B',
        oxblood: '#DC143C',
        
        // White/Gray variations for contrast
        white: '#FFFFFF',
        ivory: '#FAFAFA',
        creme: '#F5F5F5',
        pierre: '#E0E0E0',
        'gray-light': '#CCCCCC',
        'gray-medium': '#999999',
        
        // Legacy mappings for compatibility
        laiton: '#DC143C', // red
        olive: '#B22222', // dark red
        safran: '#FF1744', // bright red
        tabac: '#1a1a1a', // black
        anthracite: '#0a0a0a', // darker black
        cassé: '#FFFFFF', // white
        lin: '#F5F5F5', // light gray
        perle: '#CCCCCC', // gray
        champagne: '#FF6B6B', // light red
        sauge: '#B22222', // dark red
        cuivre: '#C41E3A', // medium red
        'bronze-warm': '#1a1a1a', // black
        // Catalogue / éditorial (or & laiton — distinct du rouge marque)
        lux: {
          gold: '#C5A059',
          'gold-muted': '#9a7d4a',
          panel: '#0f0f0f',
          'panel-elevated': '#1a1a1a',
        },
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'arabic': ['Amiri', 'serif'],
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'section': ['2rem', { lineHeight: '1.3' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slide-right': 'slideRight 1.2s ease-out forwards',
        'glint': 'glint 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        glint: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      textShadow: {
        'red': '0 0 10px rgba(220, 20, 60, 0.5)',
        'gold': '0 0 10px rgba(220, 20, 60, 0.5)', // legacy support
      },
    },
  },
  plugins: [],
}
