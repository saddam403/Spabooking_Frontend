import type { Config } from 'tailwindcss';

/**
 * Brand palette lives here so the whole site can be re-skinned for a new
 * client by editing these token values (plus src/config/business.ts).
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        sand: '#F0E9DE',
        linen: '#E5DCCE',
        sage: {
          DEFAULT: '#8A9B87',
          light: '#B7C4B4',
          dark: '#5C6F58',
          deep: '#3E4E3B',
        },
        charcoal: '#2E2B28',
        bronze: '#B08D57',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
