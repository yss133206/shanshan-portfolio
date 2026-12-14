import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      framer: fileURLToPath(new URL('./src/vendor/framer-shim.js', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('CurvedCarousel')) {
            return 'curved-carousel'
          }

          if (id.includes('node_modules/react')) {
            return 'react-vendor'
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      ignored: ['**/work/**', '**/dist/**'],
    },
  },
})
