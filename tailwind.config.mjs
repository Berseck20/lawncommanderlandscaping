/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#1a1410',
        'primary-dark-variant': '#1c1917',
        'footer-dark': '#0a0908',
        'primary-light': '#fafaf9',
        'primary-light-variant': '#f5f5f4',
        accent: '#c2704e',
        'accent-hover': '#a85d3f',
      },
      fontFamily: {
        display: ['DM Sans', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: 'var(--card-radius)',
        button: 'var(--button-radius)',
      },
      boxShadow: {
        card: 'var(--card-shadow)',
      },
      maxWidth: {
        content: 'var(--content-max-width)',
      },
      transitionDuration: {
        profile: 'var(--animation-duration)',
      },
      transitionTimingFunction: {
        profile: 'var(--animation-easing)',
      },
    },
  },
  plugins: [],
};
