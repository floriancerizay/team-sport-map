import { defineConfig } from 'vite';

// GitHub Pages : BASE_PATH=/<dépôt>/
export default defineConfig({
  base: process.env.BASE_PATH ?? './',
  build: {
    // logos et données en fichiers (public/), jamais en base64 dans les scripts
    assetsInlineLimit: 0,
  },
  test: {
    include: ['tests/**/*.test.js'],
  },
});
