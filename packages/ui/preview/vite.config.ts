import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  css: { postcss: { plugins: [] } },
  server: { port: 5180, strictPort: true, fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
});
