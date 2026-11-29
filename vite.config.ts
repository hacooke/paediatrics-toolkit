import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// PWA shortcuts - inline to avoid importing Svelte components during config load
const pwaShortcuts = [
  { name: 'Maintenance Fluids', short_name: 'Fluids', description: 'Holliday-Segar maintenance fluid calculator', url: '/tools/maintenance-fluids', icons: [{ src: '/icons/shortcut-maintenance-fluids.png', sizes: '192x192' }] },
  { name: 'Neonatal Jaundice', short_name: 'Jaundice', description: 'Bilirubin thresholds, phototherapy & exchange criteria', url: '/tools/neonatal-jaundice', icons: [{ src: '/icons/shortcut-neonatal-jaundice.png', sizes: '192x192' }] },
  { name: 'BP Percentile', short_name: 'BP %ile', description: 'Age/sex/height-adjusted blood pressure percentiles', url: '/tools/bp-percentile', icons: [{ src: '/icons/shortcut-bp-percentile.png', sizes: '192x192' }] },
  { name: 'Growth Charts', short_name: 'Growth', description: 'WHO/CDC percentiles, z-scores, growth velocity', url: '/tools/growth-charts', icons: [{ src: '/icons/shortcut-growth-charts.png', sizes: '192x192' }] },
  { name: 'Paracetamol Overdose', short_name: 'Paracetamol', description: 'Rumack-Matthew nomogram, NAC dosing protocols', url: '/tools/paracetamol-overdose', icons: [{ src: '/icons/shortcut-paracetamol-overdose.png', sizes: '192x192' }] },
  { name: 'Percentage Weight Loss', short_name: 'Weight Loss', description: 'Newborn weight change tracking & clinical thresholds', url: '/tools/weight-loss', icons: [{ src: '/icons/shortcut-weight-loss.png', sizes: '192x192' }] },
  { name: 'WETFLAG', short_name: 'WETFLAG', description: 'Paediatric resuscitation drug doses & equipment', url: '/tools/wetflag', icons: [{ src: '/icons/shortcut-wetflag.png', sizes: '192x192' }] },
];

export default defineConfig({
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
        scope: '/',
        start_url: '/',
        icons: [
          { src: '/pwa-64x64.png', sizes: '64x64', type: 'image/png', purpose: 'any' },
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
        categories: ['medical', 'health', 'productivity'],
        screenshots: [],
        shortcuts: pwaShortcuts,
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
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