import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    open: false,
    hmr: {
      protocol: 'ws',
      host: 'localhost'
    }
  },
  preview: {
    port: 5173,
    host: '0.0.0.0'
  }
})