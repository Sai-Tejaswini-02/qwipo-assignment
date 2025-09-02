import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Use the React plugin to handle JSX
  plugins: [react()],
  // Set up the proxy to forward API requests
  server: {
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
});
