import { defineConfig } from 'vite';
export default defineConfig({
  // Relative asset paths work on GitHub Pages project sites.
  base: './',
  server: { host: '0.0.0.0', port: 5173 },
  build: { target: 'es2022', sourcemap: true }
});
