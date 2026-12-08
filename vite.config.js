import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH is "/" for the live domain and "/accel-hrconsultancy/" for GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
  },
})
