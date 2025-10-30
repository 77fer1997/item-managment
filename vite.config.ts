import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/shared': path.resolve(__dirname, './src/shared'),
      '@/features': path.resolve(__dirname, './src/features'),
      '@/articles': path.resolve(__dirname, './src/features/articles'),
      '@/categories': path.resolve(__dirname, './src/features/categories'),
      '@/components': path.resolve(__dirname, './src/shared/components'),
      '@/store': path.resolve(__dirname, './src/shared/infrastructure/store'),
      '@/utils': path.resolve(__dirname, './src/shared/utils'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separar vendors principales para mejor caching
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'state-vendor': ['@reduxjs/toolkit', 'react-redux', '@tanstack/react-query'],
        },
      },
    },
  },
})
