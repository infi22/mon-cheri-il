import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // We don't need to load env for API_KEY anymore, but might be useful for other things
    const env = loadEnv(mode, '.', '');
    
    return {
      server: {
        port: 3000,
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
        // REMOVED API KEYS - NOW SECURE
        'process.env.VITE_DEV_MODE': JSON.stringify('true'),
        'import.meta.env.VITE_DEV_MODE': JSON.stringify('true'),
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
