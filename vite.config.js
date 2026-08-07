import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio_2/',
  build: {
    outDir: 'docs',
  },
  plugins: [react()],
})
