import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/water-react/', // Match your repository name for GitHub Pages
  build: {
    outDir: 'dist'
  }
})
