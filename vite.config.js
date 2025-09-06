// vite.config.js
import { defineConfig } from 'vite'
import { resolve } from 'path'
import inject from 'vite-plugin-html-inject'

export default defineConfig({
  base: '/Cinemania/',
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'src/index.html'),
        catalog: resolve(__dirname, 'src/catalog.html'),
        library: resolve(__dirname, 'src/library.html'),
      },
    },
  },
  plugins: [
    // <include src="/partials/..."></include> için
    inject(),
  ],
})
