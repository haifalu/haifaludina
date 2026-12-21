import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Multi-page site: every top-level HTML file is its own entry.
// Shared scripts and images live in public/assets and are served as-is,
// so Vite's own bundled output goes to dist/static to keep the two apart.
export default defineConfig({
  build: {
    assetsDir: 'static',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        kimee: resolve(import.meta.dirname, 'kimee.html'),
        project: resolve(import.meta.dirname, 'project.html'),
      },
    },
  },
});
