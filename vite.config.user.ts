import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// User mode config — runs on port 3002 (changed from 3001 to avoid conflict with backend)
// Usage: npm run dev:user
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3002, // Changed to 3002
        host: '0.0.0.0',
        proxy: {
          '/api': {
            target: 'http://localhost:3005',
            changeOrigin: true,
            secure: false
          }
        }
      },
      plugins: [react()],
      define: {
        // REMOVED API KEYS
        'import.meta.env.VITE_DEV_MODE': JSON.stringify('false'),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
