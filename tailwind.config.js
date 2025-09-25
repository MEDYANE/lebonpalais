/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette "Oxblood Heritage"
        oxblood: '#8B0000',
        charcoal: '#2F2F2F',
        ivory: '#F8F6F0',
        creme: '#F5F2E8',
        pierre: '#E8E6E1',
        laiton: '#B8860B',
        olive: '#808000',
        safran: '#F4A460',
        
        // Palette secondaire "Marbre & Fumée"
        tabac: '#704214',
        anthracite: '#36454F',
        cassé: '#FEFEFE',
        lin: '#F7F3E9',
        perle: '#D3D3D3',
        champagne: '#F7E7CE',
        sauge: '#9CAF88',
        cuivre: '#B87333',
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
        'gold': '0 0 10px rgba(184, 134, 11, 0.3)',
      },
    },
  },
  plugins: [],
}
