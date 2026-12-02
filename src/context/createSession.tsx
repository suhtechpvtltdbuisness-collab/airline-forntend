import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { createClient } from '../lib/api'

type Status = 'loading' | 'authed' | 'anon'

/** Session provider for the admin and partner portals: password login, restore from cookie, logout. */
export function createSession<U, C>(client: ReturnType<typeof createClient>, base: '/admin' | '/b2b') {
  interface Store { status: Status; user: U | null; login: (credentials: C) => Promise<void>; logout: () => Promise<void> }
  const Context = createContext<Store | null>(null)

  function Provider({ children }: { children: ReactNode }) {
    const [status, setStatus] = useState<Status>('loading')
    const [user, setUser] = useState<U | null>(null)

    useEffect(() => {
      let cancelled = false
      client.refresh()
        .then(() => client.call<U>(`${base}/auth/me`, { auth: true }))
        .then((me) => { if (!cancelled) { setUser(me); setStatus('authed') } })
        .catch(() => { if (!cancelled) setStatus('anon') })
      return () => { cancelled = true }
    }, [])

    const login = useCallback(async (credentials: C) => {
      const data = await client.call<{ accessToken: string; user: U }>(`${base}/auth/login`, { method: 'POST', body: credentials })
      client.setToken(data.accessToken)
      setUser(data.user)
      setStatus('authed')
    }, [])

    const logout = useCallback(async () => {
      try { await client.call(`${base}/auth/logout`, { method: 'POST', body: {}, auth: true }) } catch { /* dropped locally either way */ }
      client.setToken(null)
      setUser(null)
      setStatus('anon')
    }, [])

    const value = useMemo(() => ({ status, user, login, logout }), [status, user, login, logout])
    return <Context.Provider value={value}>{children}</Context.Provider>
  }

  function useSession() {
    const store = useContext(Context)
    if (!store) throw new Error('useSession must be used inside its provider')
    return store
  }

  return { Provider, useSession }
}
