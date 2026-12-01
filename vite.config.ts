import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Bind a saved pass to the version of the lesson the learner completed.
const modulesDirectory = new URL('./src/pages/modules/', import.meta.url)
const lessonRevisions = Object.fromEntries(
  readdirSync(modulesDirectory).filter(file => file.endsWith('.tsx')).map(file => {
    const slug = file.slice(0, -4).replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const content = readFileSync(new URL(file, modulesDirectory))
    return [slug, createHash('sha256').update(content).digest('hex').slice(0, 16)]
  })
)

export default defineConfig({
  define: { __LESSON_REVISIONS__: JSON.stringify(lessonRevisions) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeManifestIcons: false,
      manifest: {
        id: '/',
        start_url: '/',
        scope: '/',
        name: 'Clinical Chem Master',
        short_name: 'Chem Master',
        description: 'Clinical chemistry lessons, cases, and practice',
        theme_color: '#102d31',
        background_color: '#102d31',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,avif,woff,woff2}'],
        navigateFallbackDenylist: [/\/[^/?]+\.[^/]+$/]
      }
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
