import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import vercel from './vercel.json'

// Vercel serves the Google Calendar feed at /calendar.ics (vercel.json); do the same on the local server.
const feed = new URL(vercel.rewrites.find((r) => r.source === '/calendar.ics').destination)
const proxy = {
  '/calendar.ics': { target: feed.origin, changeOrigin: true, rewrite: () => feed.pathname },
}

export default defineConfig({
  plugins: [
    react(),
    mdx()
  ],
  server: { proxy },
  preview: { proxy },
})
