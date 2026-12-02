import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// In development the browser talks to /api on the dev server, which forwards to the backend.
// The backend rejects requests carrying a foreign Origin header (403), so the proxy drops it.
// In production, set VITE_API_BASE_URL and have the backend allow the site's origin.
export default defineConfig(({ mode }) => {
  const target = loadEnv(mode, process.cwd(), '').VITE_API_PROXY_TARGET || 'https://twopay-backend-production.up.railway.app'
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
          secure: true,
          configure: (proxy) => proxy.on('proxyReq', (req) => req.removeHeader('origin')),
        },
      },
    },
    preview: { proxy: { '/api': { target, changeOrigin: true, configure: (proxy) => proxy.on('proxyReq', (req) => req.removeHeader('origin')) } } },
  }
})
