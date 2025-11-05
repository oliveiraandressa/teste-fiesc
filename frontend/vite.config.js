import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // em dev redireciona chamadas /api para o backend local.
    proxy: {
      '/api': {
        target: process.env.DEV_BACKEND || 'http://localhost:4000',
        changeOrigin: true,
        secure: false
      }
    }
  }
});