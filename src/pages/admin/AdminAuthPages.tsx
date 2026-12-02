import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { useAdmin } from '../../context/portals'
import { adminClient } from '../../lib/api'
import { Btn, Input, Notice, useAction } from './kit'

function Frame({ title, subtitle, onSubmit, children }: { title: string; subtitle: string; onSubmit: (e: FormEvent<HTMLFormElement>) => void; children: ReactNode }) {
  return (
    <div className="grid min-h-screen place-items-center bg-navy p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-xl">
        <img src={logo} alt="Two2Pay" className="mx-auto h-20 w-auto" />
        <div className="text-center"><h1 className="text-2xl font-bold text-navy">{title}</h1><p className="text-sm text-muted">{subtitle}</p></div>
        {children}
      </form>
    </div>
  )
}

export function AdminLogin() {
  const { status, login } = useAdmin()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/admin'
  const { busy, error, run } = useAction()
  if (status === 'authed' && !busy) return <Navigate to={from} replace />
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    void run(async () => { await login({ email: String(form.get('email')), password: String(form.get('password')) }); navigate(from, { replace: true }) })
  }
  return (
    <Frame title="Admin sign in" subtitle="Two2Pay administration" onSubmit={submit}>
      {error && <Notice>{error}</Notice>}
      <Input label="Email" name="email" type="email" autoComplete="username" required autoFocus />
      <Input label="Password" name="password" type="password" autoComplete="current-password" required />
      <Btn type="submit" variant="sun" disabled={busy} className="w-full">{busy ? 'Signing in…' : 'Sign in'}</Btn>
      <Link to="/admin/forgot-password" className="block text-center text-sm font-semibold text-navy hover:underline">Forgot password?</Link>
    </Frame>
  )
}

export function AdminForgotPassword() {
  const { busy, error, run } = useAction()
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email'))
    void run(async () => { await adminClient.call('/admin/auth/forgot-password', { method: 'POST', body: { email } }); setSent(true) })
  }
  return (
    <Frame title="Reset password" subtitle="We’ll email you a reset link" onSubmit={submit}>
      {error && <Notice>{error}</Notice>}
      {sent ? <Notice kind="ok">If that account exists, a reset link is on its way.</Notice> : (
        <>
          <Input label="Email" name="email" type="email" required autoFocus />
          <Btn type="submit" variant="sun" disabled={busy} className="w-full">{busy ? 'Sending…' : 'Send reset link'}</Btn>
        </>
      )}
      <Link to="/admin/login" className="block text-center text-sm font-semibold text-navy hover:underline">Back to sign in</Link>
    </Frame>
  )
}

/** The reset email links here with the token after `#token=`. */
export function AdminResetPassword() {
  const { busy, error, run } = useAction()
  const [done, setDone] = useState(false)
  const token = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? ''
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const newPassword = String(new FormData(event.currentTarget).get('newPassword'))
    void run(async () => { await adminClient.call('/admin/auth/reset-password', { method: 'POST', body: { token, newPassword } }); setDone(true) })
  }
  return (
    <Frame title="Set a new password" subtitle="Choose a long passphrase" onSubmit={submit}>
      {!token && <Notice>This reset link is missing its token. Open the link from your email again.</Notice>}
      {error && <Notice>{error}</Notice>}
      {done ? <Notice kind="ok">Password updated. You can sign in now.</Notice> : (
        <>
          <Input label="New password" name="newPassword" type="password" minLength={12} autoComplete="new-password" required />
          <Btn type="submit" variant="sun" disabled={busy || !token} className="w-full">{busy ? 'Saving…' : 'Save password'}</Btn>
        </>
      )}
      <Link to="/admin/login" className="block text-center text-sm font-semibold text-navy hover:underline">Back to sign in</Link>
    </Frame>
  )
}
