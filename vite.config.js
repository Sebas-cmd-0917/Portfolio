import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages sirve el sitio en /Portfolio/
  base: '/Portfolio/',
  plugins: [react()],
})
