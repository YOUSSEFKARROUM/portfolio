import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relative : le site est servi sous /portfolio/ sur GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
  },
})
