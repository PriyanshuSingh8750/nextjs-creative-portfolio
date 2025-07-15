/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "bg-firefly-radial"
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)'],
      },
      colors: {
        background: 'rgb(var(--background))',
        foreground: 'rgb(var(--foreground))',
        muted: 'rgb(var(--muted))',
        accent: '#0FF0B3', // 🌊 Electric Teal
      },
      backgroundImage: {
        // Firefly glow restored to yellowish light (original look)
        'firefly-radial': 'radial-gradient(50% 50% at 50% 50%, rgba(254,254,91,0.9) 0%, rgba(254,254,91,0.1) 50%, rgba(217,217,217,0) 100%)',
      },
      boxShadow: {
        // Glassmorphism glow tweaked for teal accent
        'glass-inset': 'inset 0 17px 5px -9px rgba(15,240,179,0.05)',
        'glass-sm': '5px 5px 20px 0px rgba(15,240,179,0.3)',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
      },
      animation: {
        'spin-slow': 'spin 40s linear infinite',
        'spin-slow-reverse': 'spin-reverse 40s linear infinite',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
};
