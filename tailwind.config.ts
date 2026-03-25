import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f1ff',
          100: '#ebe5ff',
          200: '#d9ceff',
          300: '#bea6ff',
          400: '#9f70ff',
          500: '#843dff',
          600: '#7c3aed',
          700: '#6b21a8',
          800: '#581c87',
          900: '#4c1d95',
        },
        sidebar: {
          50: '#faf7ff',
          100: '#f3edff',
          200: '#e9dfff',
          300: '#d8c4ff',
          400: '#c49fff',
          500: '#ac78ff',
          600: '#9654ff',
          700: '#8b3eff',
          800: '#7c29f0',
          900: '#663399',
        },
      },
    },
  },
  plugins: [],
}
export default config