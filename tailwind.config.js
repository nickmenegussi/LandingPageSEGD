module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 2s ease-in-out forwards',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'float': 'float 8s ease-in-out infinite',
        'slide-in-right': 'slideInRight 1.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { 
            opacity: '0', 
            transform: 'translateY(30px) scale(0.95)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateY(0) scale(1)' 
          },
        },
        glow: {
          '0%': { 
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.3)',
            borderColor: 'rgba(245, 158, 11, 0.3)'
          },
          '100%': { 
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.6), 0 0 40px rgba(245, 158, 11, 0.3)',
            borderColor: 'rgba(245, 158, 11, 0.6)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(1deg)' },
          '66%': { transform: 'translateY(-5px) rotate(-1deg)' },
        },
        slideInRight: {
          '0%': { 
            opacity: '0', 
            transform: 'translateX(50px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'translateX(0)' 
          },
        }
      }
    },
  },
  plugins: [],
}