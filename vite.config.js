import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build both the Aura Music app and its standalone download page.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        download: 'download.html',
      },
    },
  },
})
