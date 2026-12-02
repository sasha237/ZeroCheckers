import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@zero-checkers/engine': fileURLToPath(new URL('../engine/src/index.ts', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['@zero-checkers/engine'],
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
