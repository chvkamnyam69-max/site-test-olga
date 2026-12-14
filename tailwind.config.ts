import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './utils/**/*.ts',
  ],
  theme: {
    extend: {
      colors: {
        rose: '#C96F86',
        berry: '#9E2F52',
        milk: '#FBF1F0',
        blush: '#F2DADB',
        ink: '#2B2326',
      },
      fontFamily: {
        display: ['Prata', ...defaultTheme.fontFamily.serif],
        sans: ['Onest', ...defaultTheme.fontFamily.sans],
      },
    },
  },
} satisfies Config
