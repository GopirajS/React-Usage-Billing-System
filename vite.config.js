import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// To change port, edit the value below or use: npm run dev -- --port 4000
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
