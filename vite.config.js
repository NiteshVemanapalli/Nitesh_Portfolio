import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // If you deploy to GitHub Pages under a repo subpath, set:
  // base: '/your-repo-name/',
  base: process.env.VITE_BASE_PATH || '/',
})
