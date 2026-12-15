import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),

    VitePWA({
      // 'autoUpdate' = new service worker activates automatically in background
      // No need for user to manually refresh
      registerType: 'autoUpdate',

      // Include these files in the PWA precache
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'icons/*.png'],

      // Web App Manifest — what appears when user installs the app
      manifest: {
        name:             'WakeUp Café',
        short_name:       'WakeUp Café',
        description:      'Order fresh coffee & food from WakeUp Café',
        theme_color:      '#6F4E37',
        background_color: '#FAF6F1',
        display:          'standalone',      // looks like a native app (no browser chrome)
        orientation:      'portrait',
        scope:            '/',
        start_url:        '/',
        icons: [
          {
            src:   '/icons/icon-192.png',
            sizes: '192x192',
            type:  'image/png',
          },
          {
            src:   '/icons/icon-512.png',
            sizes: '512x512',
            type:  'image/png',
          },
          {
            src:     '/icons/icon-512.png',
            sizes:   '512x512',
            type:    'image/png',
            purpose: 'any maskable',    // for adaptive icons on Android
          },
        ],
      },

      // Workbox config — controls caching strategy
      workbox: {
        // Pre-cache all built assets (JS, CSS, HTML)
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],

        // Runtime caching rules
        runtimeCaching: [
          {
            // Cache Google Fonts
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler:    'CacheFirst',
            options: {
              cacheName:        'google-fonts-cache',
              expiration:       { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Cache Google Font files
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler:    'CacheFirst',
            options: {
              cacheName:        'gstatic-fonts-cache',
              expiration:       { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Cache Cloudinary images (menu photos)
            urlPattern: /^https:\/\/res\.cloudinary\.com\/.*/i,
            handler:    'CacheFirst',
            options: {
              cacheName:  'cloudinary-images',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 7 }, // 7 days
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Network-first for Firebase API calls (always try fresh data)
            urlPattern: /^https:\/\/firestore\.googleapis\.com\/.*/i,
            handler:    'NetworkFirst',
            options: {
              cacheName:        'firestore-cache',
              networkTimeoutSeconds: 5,
              expiration:       { maxEntries: 50, maxAgeSeconds: 60 * 5 }, // 5 min fallback
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },

      // Dev options — show PWA in development too
      devOptions: {
        enabled: true,
        type:    'module',
      },
    }),
  ],
})