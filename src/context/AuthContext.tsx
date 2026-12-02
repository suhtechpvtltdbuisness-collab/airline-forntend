import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { customerClient } from '../lib/api'

const api = customerClient.call
const refreshSession = customerClient.refresh
const setAccessToken = customerClient.setToken

export interface Customer {
  id: string
  mobile?: string
  countryCode?: string
  firstName?: string
  lastName?: string
  email?: string
  [key: string]: unknown
}

export interface OtpRequest { requestId: string; resendAfterSeconds?: number; devOtp?: string }

type Status = 'loading' | 'authed' | 'anon'

interface AuthStore {
  status: Status
  user: Customer | null
  sendOtp: (mobile: string) => Promise<OtpRequest>
  resendOtp: (requestId: string) => Promise<OtpRequest>
  verifyOtp: (requestId: string, otp: string) => Promise<{ isNewCustomer: boolean }>
  updateProfile: (patch: { firstName?: string; lastName?: string; email?: string }) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthStore | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading')
  const [user, setUser] = useState<Customer | null>(null)

  // Restore the session from the refresh-token cookie on first load.
  useEffect(() => {
    let cancelled = false
    refreshSession()
      .then(() => api<Customer>('/b2c/auth/me', { auth: true }))
      .then((me) => { if (!cancelled) { setUser(me); setStatus('authed') } })
      .catch(() => { if (!cancelled) setStatus('anon') })
    return () => { cancelled = true }
  }, [])

  const sendOtp = useCallback((mobile: string) => api<OtpRequest>('/b2c/auth/send-otp', { method: 'POST', body: { countryCode: '+91', mobile, acceptedTerms: true } }), [])
  const resendOtp = useCallback((requestId: string) => api<OtpRequest>('/b2c/auth/resend-otp', { method: 'POST', body: { requestId } }), [])

  const verifyOtp = useCallback(async (requestId: string, otp: string) => {
    const data = await api<{ accessToken: string; user: Customer; isNewCustomer?: boolean }>('/b2c/auth/verify-otp', { method: 'POST', body: { requestId, otp } })
    setAccessToken(data.accessToken)
    setUser(data.user)
    setStatus('authed')
    return { isNewCustomer: Boolean(data.isNewCustomer) }
  }, [])

  const updateProfile = useCallback(async (patch: { firstName?: string; lastName?: string; email?: string }) => {
    await api('/b2c/profile', { method: 'PATCH', body: patch, auth: true })
    setUser(await api<Customer>('/b2c/auth/me', { auth: true }))
  }, [])

  const logout = useCallback(async () => {
    try { await api('/b2c/auth/logout', { method: 'POST', body: {}, auth: true }) } catch { /* the session is dropped locally either way */ }
    setAccessToken(null)
    setUser(null)
    setStatus('anon')
  }, [])

  const value = useMemo(() => ({ status, user, sendOtp, resendOtp, verifyOtp, updateProfile, logout }), [status, user, sendOtp, resendOtp, verifyOtp, updateProfile, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const store = useContext(AuthContext)
  if (!store) throw new Error('useAuth must be used inside AuthProvider')
  return store
}
