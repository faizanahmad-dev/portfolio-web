// Vite configuration for React with SVGR support
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [
    react(),
    svgr() // Enables SVG imports as React components
  ],
  build: {
    outDir: 'dist',
    sourcemap: true // Helps with debugging
  },
  server: {
    port: 3000,
    host: true, // Enable network access
    open: true // Auto-open browser on dev server start
  }
})