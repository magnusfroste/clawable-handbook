/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        claw: {
          50: '#fef7ee',
          100: '#fdecd3',
          200: '#fad5a5',
          300: '#f6b76d',
          400: '#f19032',
          500: '#ee7611',
          600: '#df5c07',
          700: '#b94409',
          800: '#93360e',
          900: '#772f0f',
          950: '#401505',
        },
        biz: {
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
          950: '#172554',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e2e1e4',
          200: '#c4c3c9',
          300: '#a09ea7',
          400: '#7d7a84',
          500: '#625f6a',
          600: '#4e4c54',
          700: '#403e45',
          800: '#2a292e',
          900: '#1a191d',
          950: '#0d0c0f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.dark.300'),
            '--tw-prose-headings': theme('colors.white'),
            '--tw-prose-links': theme('colors.claw.400'),
            '--tw-prose-bold': theme('colors.white'),
            '--tw-prose-code': theme('colors.claw.300'),
            '--tw-prose-quotes': theme('colors.dark.300'),
            maxWidth: 'none',
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
