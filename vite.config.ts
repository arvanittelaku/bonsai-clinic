import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base matches the GitHub Pages path: https://<user>.github.io/bonsai-clinic/
export default defineConfig({
  base: '/bonsai-clinic/',
  plugins: [react(), tailwindcss()],
})
