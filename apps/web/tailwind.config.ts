import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

export default {
  content: [
    './src/views/**/*.{ts,tsx,html}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    typography,
  ],
} satisfies Config
