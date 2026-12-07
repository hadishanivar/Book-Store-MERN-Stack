import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    // Allow access through the sandbox preview host (https://<port>-<id>.e2b.app)
    allowedHosts: true,
    // Proxy API calls to the Express backend so the browser only ever talks
    // to the dev server origin (no localhost / mixed-content issues).
    proxy: {
      '/books': {
        target: 'http://127.0.0.1:5555',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://127.0.0.1:5555',
        changeOrigin: true,
      },
    },
  },
});
