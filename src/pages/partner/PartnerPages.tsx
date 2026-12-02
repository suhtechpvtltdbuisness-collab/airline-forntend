import { Fragment, useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { PartnerProvider, usePartner } from '../../context/portals'
import { partnerClient, query } from '../../lib/api'
import { Badge, Btn, Input, Notice, Select, fmtDate, useAction } from '../admin/kit'

export function PartnerRoot() {
  return <PartnerProvider><Outlet /></PartnerProvider>
}

function Frame({ title, subtitle, children, wide }: { title: string; subtitle?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className="bg-soft px-4 py-12">
      <div className={`card mx-auto space-y-4 bg-white p-6 sm:p-9 ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
        <div><h1 className="text-3xl font-extrabold text-navy">{title}</h1>{subtitle && <p className="mt-1 text-muted">{subtitle}</p>}</div>
        {children}
      </div>
    </div>
  )
}

function useCaptcha() {
  const [captcha, setCaptcha] = useState<{ captchaId: string; image: string } | null>(null)
  const [answer, setAnswer] = useState('')
  const reload = useCallback(async () => {
    setAnswer('')
    try { setCaptcha(await partnerClient.call('/b2b/auth/captcha')) } catch { setCaptcha(null) }
  }, [])
  useEffect(() => { void reload() }, [reload])
  const field = (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        {captcha ? <img src={captcha.image} alt="CAPTCHA" className="h-12 rounded-lg border border-line" /> : <span className="text-sm text-muted">Loading CAPTCHA…</span>}
        <Btn variant="ghost" onClick={() => void reload()}>Refresh</Btn>
      </div>
      <Input label="Type the characters shown" value={answer} onChange={(e) => setAnswer(e.target.value)} autoComplete="off" required />
    </div>
  )
  return { id: captcha?.captchaId ?? '', answer, field, reload }
}

export function PartnerLogin() {
  const { status, login } = usePartner()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/partner'
  const captcha = useCaptcha()
  const { busy, error, run } = useAction()
  if (status === 'authed' && !busy) return <Navigate to={from} replace />

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    void run(async () => {
      try {
        await login({ username: String(f.get('username')), password: String(f.get('password')), rememberMe: f.get('rememberMe') === 'on', captchaId: captcha.id, captchaAnswer: captcha.answer })
        navigate(from, { replace: true })
      } catch (e) { await captcha.reload(); throw e } // a CAPTCHA works for one attempt only
    })
  }
  return (
    <Frame title="Partner login" subtitle="Sign in to your Two2Pay partner account.">
      <form onSubmit={submit} className="space-y-4">
        {error && <Notice>{error}</Notice>}
        <Input label="Username" name="username" autoComplete="username" required />
        <Input label="Password" name="password" type="password" autoComplete="current-password" required />
        {captcha.field}
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="rememberMe" className="size-4" /> Keep me signed in</label>
        <Btn type="submit" variant="sun" disabled={busy || !captcha.id} className="h-12 w-full">{busy ? 'Signing in…' : 'Login'}</Btn>
      </form>
      <p className="text-center text-sm"><Link to="/partner/forgot-password" className="font-semibold text-navy hover:underline">Forgot password?</Link> · <Link to="/partner/signup" className="font-semibold text-navy hover:underline">Become a partner</Link></p>
    </Frame>
  )
}

export function PartnerForgot() {
  const captcha = useCaptcha()
  const { busy, error, run } = useAction()
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const username = String(new FormData(event.currentTarget).get('username'))
    void run(async () => {
      try { await partnerClient.call('/b2b/auth/forgot-password', { method: 'POST', body: { username, captchaId: captcha.id, captchaAnswer: captcha.answer } }); setSent(true) }
      catch (e) { await captcha.reload(); throw e }
    })
  }
  return (
    <Frame title="Forgot password" subtitle="We’ll email a reset link to your registered address.">
      {sent ? <Notice kind="ok">If that account exists, a reset link is on its way.</Notice> : (
        <form onSubmit={submit} className="space-y-4">
          {error && <Notice>{error}</Notice>}
          <Input label="Username" name="username" required />
          {captcha.field}
          <Btn type="submit" variant="sun" disabled={busy || !captcha.id} className="h-12 w-full">{busy ? 'Sending…' : 'Send reset link'}</Btn>
        </form>
      )}
      <p className="text-center text-sm"><Link to="/partner/login" className="font-semibold text-navy hover:underline">Back to login</Link></p>
    </Frame>
  )
}

/** The reset email links here with the token after `#token=`. */
export function PartnerReset() {
  const { busy, error, run } = useAction()
  const [done, setDone] = useState(false)
  const token = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? ''
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const newPassword = String(new FormData(event.currentTarget).get('newPassword'))
    void run(async () => { await partnerClient.call('/b2b/auth/reset-password', { method: 'POST', body: { token, newPassword } }); setDone(true) })
  }
  return (
    <Frame title="Set your password" subtitle="Choose a long passphrase you haven’t used before.">
      {!token && <Notice>This link is missing its token. Open it again from your email.</Notice>}
      {done ? <Notice kind="ok">Password saved. You can log in now.</Notice> : (
        <form onSubmit={submit} className="space-y-4">
          {error && <Notice>{error}</Notice>}
          <Input label="New password" name="newPassword" type="password" minLength={12} autoComplete="new-password" required />
          <Btn type="submit" variant="sun" disabled={busy || !token} className="h-12 w-full">{busy ? 'Saving…' : 'Save password'}</Btn>
        </form>
      )}
      <p className="text-center text-sm"><Link to="/partner/login" className="font-semibold text-navy hover:underline">Go to login</Link></p>
    </Frame>
  )
}

export function PartnerHome() {
  const { status, user, logout } = usePartner()
  const navigate = useNavigate()
  const location = useLocation()
  if (status === 'loading') return <p className="py-24 text-center text-muted">Loading…</p>
  if (status === 'anon') return <Navigate to="/partner/login" replace state={{ from: location.pathname }} />
  const rows: [string, ReactNode][] = [
    ['Agency', String(user?.agencyName ?? '—')], ['Username', String(user?.username ?? '—')],
    ['Name', [user?.firstName, user?.lastName].filter(Boolean).join(' ') || '—'], ['Email', String(user?.email ?? '—')],
    ['Mobile', String(user?.mobile ?? '—')], ['Status', <Badge key="s" value={user?.status} />], ['Last login', fmtDate(user?.lastLoginAt)],
  ]
  return (
    <Frame title={`Welcome, ${String(user?.firstName ?? 'partner')}`} subtitle="Your Two2Pay partner account" wide>
      <dl className="grid grid-cols-[8rem_1fr] gap-y-3 text-sm">{rows.map(([k, v]) => <Fragment key={k}><dt className="text-muted">{k}</dt><dd>{v}</dd></Fragment>)}</dl>
      <Btn variant="ghost" onClick={() => logout().then(() => navigate('/partner/login'))}>Logout</Btn>
    </Frame>
  )
}

export function PartnerSignup() {
  const { busy, error, run } = useAction()
  const [reference, setReference] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const body = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    void run(async () => { setReference((await partnerClient.call<{ referenceNumber: string }>('/b2b/partner-inquiries', { method: 'POST', body })).referenceNumber) })
  }
  if (reference) {
    return (
      <Frame title="Thank you!" subtitle="We’ve received your inquiry.">
        <Notice kind="ok">Your reference number is <b>{reference}</b>. Keep it safe: you need it, with your mobile number, to check the status.</Notice>
        <Link to="/partner/status" className="font-semibold text-navy underline">Check inquiry status</Link>
      </Frame>
    )
  }
  return (
    <Frame title="Become a partner" subtitle="Tell us about your business and our team will get in touch." wide>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        {error && <div className="sm:col-span-2"><Notice>{error}</Notice></div>}
        <Input label="Agency name" name="agencyName" minLength={2} required className="sm:col-span-2" />
        <Select label="Business type" name="businessType" options={[{ value: 'TRAVEL', label: 'Travel' }, { value: 'BANKING', label: 'Banking' }]} />
        <span />
        <Input label="First name" name="firstName" required />
        <Input label="Last name" name="lastName" required />
        <Input label="Email" name="email" type="email" required />
        <Input label="Mobile (10 digits)" name="mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required />
        <Input label="State" name="state" minLength={2} required />
        <Input label="City" name="city" minLength={2} required />
        <Input label="Pincode" name="pincode" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required />
        <Input label="Message (optional)" name="message" />
        <Btn type="submit" variant="sun" disabled={busy} className="h-12 sm:col-span-2">{busy ? 'Submitting…' : 'Submit inquiry'}</Btn>
        <p className="text-center text-sm sm:col-span-2">Already a partner? <Link to="/partner/login" className="font-semibold text-navy hover:underline">Login</Link> · <Link to="/partner/status" className="font-semibold text-navy hover:underline">Check status</Link></p>
      </form>
    </Frame>
  )
}

export function PartnerStatus() {
  const { busy, error, run } = useAction()
  const [result, setResult] = useState<Record<string, unknown> | null>(null)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const f = new FormData(event.currentTarget)
    void run(async () => setResult(await partnerClient.call(`/b2b/partner-inquiries/status${query({ referenceNumber: String(f.get('referenceNumber')).trim(), mobile: String(f.get('mobile')).trim() })}`)))
  }
  return (
    <Frame title="Inquiry status" subtitle="Enter the reference number and the mobile number from your form.">
      <form onSubmit={submit} className="space-y-4">
        {error && <Notice>{error}</Notice>}
        <Input label="Reference number" name="referenceNumber" required />
        <Input label="Mobile (10 digits)" name="mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required />
        <Btn type="submit" variant="sun" disabled={busy} className="h-12 w-full">{busy ? 'Checking…' : 'Check status'}</Btn>
      </form>
      {result && <div className="rounded-xl bg-soft p-4 text-sm">{Object.entries(result).filter(([, v]) => typeof v !== 'object').map(([k, v]) => <p key={k}><span className="text-muted">{k}: </span>{k === 'status' ? <Badge value={v} /> : /At$/.test(k) ? fmtDate(v) : String(v)}</p>)}</div>}
      <p className="text-center text-sm"><Link to="/partner/signup" className="font-semibold text-navy hover:underline">New inquiry</Link></p>
    </Frame>
  )
}
