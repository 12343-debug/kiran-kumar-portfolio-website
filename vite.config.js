import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Netlify / local preview use site root. Set VITE_BASE=/kiran-portfolio/ only for GitHub Pages builds.
  base: process.env.VITE_BASE || '/',
  server: { port: 5173, host: true },
})
