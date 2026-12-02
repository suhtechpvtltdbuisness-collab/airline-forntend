import { ArrowRight, Lock, Smartphone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, type OtpRequest } from '../../context/AuthContext'
import { ApiError } from '../../lib/api'
import AuthLayout from './AuthLayout'
import { AuthButton, AuthField } from './AuthUi'

const messages: Record<string, string> = {
  INVALID_OTP: 'That code is incorrect. Please check it and try again.',
  OTP_EXPIRED: 'That code has expired. Request a new one.',
  OTP_ATTEMPTS_EXCEEDED: 'Too many incorrect attempts. Request a new code.',
  OTP_COOLDOWN: 'Please wait a moment before requesting another code.',
  OTP_LIMIT_REACHED: 'You have requested too many codes. Try again later.',
  RATE_LIMITED: 'Too many requests. Please slow down and try again shortly.',
  ACCOUNT_DISABLED: 'This account has been blocked. Contact support for help.',
  VALIDATION_ERROR: 'Please check the details you entered.',
}
const describe = (error: unknown) => (error instanceof ApiError ? messages[error.code] ?? error.message : 'Something went wrong. Please try again.')

/** Customers sign in with a mobile number and a one-time code; the account is created on first success. */
export default function AuthFlow({ mode }: { mode: 'login' | 'signup' }) {
  const { status, sendOtp, resendOtp, verifyOtp } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/account'
  const [mobile, setMobile] = useState('')
  const [accepted, setAccepted] = useState(true)
  const [otp, setOtp] = useState('')
  const [request, setRequest] = useState<OtpRequest | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [wait, setWait] = useState(0)

  useEffect(() => {
    if (wait <= 0) return
    const id = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(id)
  }, [wait])

  if (status === 'authed' && !busy) return <Navigate to={from} replace />

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try { await action() } catch (e) { setError(describe(e)) } finally { setBusy(false) }
  }

  const begin = (next: OtpRequest) => { setRequest(next); setWait(next.resendAfterSeconds ?? 30); if (next.devOtp) setOtp(next.devOtp) }

  const submit = () =>
    run(async () => {
      if (!request) return begin(await sendOtp(mobile))
      const { isNewCustomer } = await verifyOtp(request.requestId, otp)
      navigate(isNewCustomer ? '/account/profile' : from, { replace: true })
    })

  const resend = () => request && run(async () => begin(await resendOtp(request.requestId)))

  const title = request ? 'Verify your mobile' : mode === 'login' ? 'Welcome back' : 'Create Account'
  const subtitle = request ? `Enter the code sent to +91 ${mobile}` : mode === 'login' ? 'Login to manage your trips and payments.' : 'Get started with Two2Pay'

  return (
    <AuthLayout title={title} subtitle={subtitle} onSubmit={submit}>
      {error && <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      {request ? (
        <>
          <AuthField icon={<Lock />} placeholder="Enter 6-digit code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" autoFocus required />
          {request.devOtp && <p className="text-xs text-muted">Development server: code filled in for you.</p>}
          <AuthButton type="submit" disabled={busy}>{busy ? 'Verifying…' : 'Verify & Continue'} <ArrowRight className="size-4" /></AuthButton>
          <AuthButton variant="outline" onClick={resend} disabled={busy || wait > 0}>{wait > 0 ? `Resend code in ${wait}s` : 'Resend code'}</AuthButton>
          <AuthButton variant="outline" onClick={() => { setRequest(null); setOtp(''); setError('') }}>Change mobile number</AuthButton>
        </>
      ) : (
        <>
          <AuthField icon={<Smartphone />} prefix="+91" type="tel" placeholder="Enter your Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} title="Enter a valid 10-digit mobile number" autoComplete="tel-national" autoFocus required />
          <label className="flex items-start gap-2 text-sm text-[#3d4f82]">
            <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 size-4" />
            <span>I agree to the <Link to="/terms" className="font-semibold text-[#2f55d4] underline">Terms</Link> &amp; <Link to="/privacy" className="font-semibold text-[#2f55d4] underline">Privacy Policy</Link></span>
          </label>
          <AuthButton type="submit" disabled={busy}>{busy ? 'Sending code…' : 'Continue'} <ArrowRight className="size-4" /></AuthButton>
          <p className="text-center text-sm font-medium text-[#3d4f82]">
            {mode === 'login' ? <>New to Two2Pay? <Link to="/signup" className="font-bold text-[#2f55d4] hover:underline">Sign Up</Link></> : <>Already have an account? <Link to="/login" className="font-bold text-[#2f55d4] hover:underline">Login</Link></>}
          </p>
          <p className="text-center text-xs text-muted">We’ll text you a one-time code. No password needed.</p>
        </>
      )}
    </AuthLayout>
  )
}
