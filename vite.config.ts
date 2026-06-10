import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves from /devforge/ — required or the deployed page is blank.
  base: '/devforge/',
  plugins: [react(), tailwindcss()],
})
