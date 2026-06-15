/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      // Iki Hotel — warm wabi-sabi palette.
      // Swap these values to retune the whole site's color theme in one place.
      colors: {
        sand: {
          DEFAULT: '#F5F0E8', // warm off-white background
          deep: '#EAE2D5', // slightly deeper panel tone
        },
        clay: {
          DEFAULT: '#C8A98A', // warm accent
          deep: '#B08968', // deeper accent / hover
        },
        terracotta: {
          DEFAULT: '#B0573C', // Ipoh terracotta — primary brand accent
          deep: '#8F4530', // deeper terracotta / hover
        },
        wood: '#7A5C45', // deep warm timber — strong accents
        charcoal: '#2B2825', // primary text / dark sections
        stone: '#8C857B', // muted text
        ink: '#26211C', // dark section base
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wide2: '0.18em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};
