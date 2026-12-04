import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'
import { pwaShortcutsData } from './src/lib/tools-data.ts'

export default defineConfig({
  base: '/paediatrics-toolkit/',
  plugins: [
    svelte(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'apple-touch-icon.png'],
      manifest: {
        name: 'Paediatrics Toolkit',
        short_name: 'PaedsKit',
        description: 'Clinical tools for paediatric care',
        theme_color: '#FFFBF5',
        background_color: '#FFFBF5',
        display: 'standalone',
        orientation: 'portrait-primary',
        scope: '/paediatrics-toolkit/',
        start_url: '/paediatrics-toolkit/',
        icons: [
          { src: '/paediatrics-toolkit/pwa-64x64.png', sizes: '64x64', type: 'image/png', purpose: 'any' },
          { src: '/paediatrics-toolkit/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/paediatrics-toolkit/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/paediatrics-toolkit/maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
        categories: ['medical', 'health', 'productivity'],
        screenshots: [],
        shortcuts: pwaShortcutsData,
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        runtimeCaching: [
          { urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i, handler: 'CacheFirst', options: { cacheName: 'google-fonts-stylesheets', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } } },
          { urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i, handler: 'CacheFirst', options: { cacheName: 'google-fonts-webfonts', expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 }, cacheableResponse: { statuses: [0, 200] } } }
        ],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true
      },
      devOptions: {
        enabled: false,
        type: 'module'
      }
    })
  ],
})
