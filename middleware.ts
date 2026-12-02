import { next, rewrite } from '@vercel/functions'

// Production counterpart of the dev proxy in vite.config.ts: forwards /api to the backend.
// The backend rejects foreign Origin headers (403), so this site's own origin is dropped.
// Requests from other sites keep theirs and are still rejected by the backend.
declare const process: { env: Record<string, string | undefined> }
const TARGET = process.env.API_PROXY_TARGET || 'https://twopay-backend-production.up.railway.app'

export const config = { matcher: '/api/:path*' }

export default function middleware(request: Request) {
  const url = new URL(request.url)
  if (!url.pathname.startsWith('/api/')) return next()

  const headers = new Headers(request.headers)
  if (headers.get('origin') === url.origin) headers.delete('origin')

  return rewrite(new URL(url.pathname + url.search, TARGET), { request: { headers } })
}
