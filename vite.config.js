import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Link previews need a full address. Netlify provides it as URL; elsewhere set SITE_URL.
const site = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '')
const shareImage = { name: 'share-image', transformIndexHtml: (html) => html.replace('%SHARE_IMAGE%', site ? `${site}/share.jpg` : './share.jpg') }

// base './' keeps every asset path relative, so the build works in any folder or on any domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), shareImage],
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
})
