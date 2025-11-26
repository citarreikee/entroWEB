import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Production build optimizations
    rollupOptions: {
      output: {
        // Manual chunks for better caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 1000,
    // CSS code splitting
    cssCodeSplit: true,
    // Source maps for production debugging (disable for smaller builds)
    sourcemap: false,
    // Minification using esbuild (faster than terser)
    minify: 'esbuild',
    // Target modern browsers for smaller bundle
    target: 'es2015',
  },
  // Performance optimizations
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
  // Modern browser support
  esbuild: {
    drop: ['console', 'debugger'], // Remove console.logs in production
  },
})
