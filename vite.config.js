import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Dev-only stand-in for worker/index.js
  const { UNSPLASH_ACCESS_KEY } = loadEnv(mode, process.cwd(), '');

  return {
    build: {
      outDir: 'dist',
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: 'https://api.unsplash.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` },
        },
      },
    },
  };
});
