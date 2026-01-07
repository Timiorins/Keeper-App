import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',  // ← your backend port (change if you use a different one)
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, '')  // optional, only if you want to remove /api prefix on backend
      }
    }
  }
  

})
// https://vite.dev/config/
