import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base works for any GitHub Pages repo name (user.github.io/<repo>/),
  // because routing is hash-based and all assets are referenced relatively.
  base: './',
  plugins: [react()],
})
