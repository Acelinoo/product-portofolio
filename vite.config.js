import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.glb'],
  build: {
    minify: 'esbuild',
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['motion'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-physics': ['@react-three/rapier', '@dimforge/rapier3d-compat'],
          'vendor-meshline': ['meshline'],
        }
      }
    }
  }
})
