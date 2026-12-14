import { defineConfig } from 'vite';

export default defineConfig({
  server: { proxy: { '/posts': 'http://127.0.0.1:5000' } },
  preview: { proxy: { '/posts': 'http://127.0.0.1:5000' } }
});
