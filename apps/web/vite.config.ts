import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Centralis Web Application Vite + Vitest Configuration
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts'
  }
});
