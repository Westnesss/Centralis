import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Centralis Web Application Vite Configuration
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  }
});
