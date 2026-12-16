import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    // The Three.js hero is an optional, lazy-loaded chunk that never blocks initial render.
    chunkSizeWarningLimit: 1000,
  },
})
