import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue2'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      // keep manual registration in src/registerServiceWorker.js
      injectRegister: null,
      registerType: 'autoUpdate',
      // generate the service worker with the name expected by registerServiceWorker.js
      filename: 'service-worker.js',
      manifestFilename: 'manifest.webmanifest',
      includeAssets: ['favicon.ico', 'robots.txt', 'img/icons/apple-touch-icon.png'],
      manifest: {
        name: 'Timeline',
        short_name: 'Timeline',
        description: 'Timeline app',
        theme_color: '#2c3e50',
        background_color: '#eef0fc',
        display: 'standalone',
        start_url: '.',
        scope: '.',
        icons: [
          {
            src: 'img/icons/android-chrome-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'img/icons/android-chrome-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'img/icons/android-chrome-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
    }),
  ],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // silence deprecation noise from legacy scss in this project
        silenceDeprecations: ['legacy-js-api', 'import'],
      },
    },
  },
  build: {
    outDir: 'dist',
  },
})
