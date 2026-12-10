import { useState } from 'react'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'

export interface Lookup { mobile: string; from: string; to: string; lookupToken: string }

const post = <T,>(path: string, body: unknown) => customerClient.call<T>(path, { method: 'POST', auth: true, body })
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

/**
 * Mobile number and date range. Bharat Connect rule: an OTP sent to the number must be verified
 * before anything is searched by it. Calls onVerified with the token the server needs.
 */
export default function MobileLookup({ action, onVerified }: { action: string; onVerified: (lookup: Lookup) => void }) {
  const [mobile, setMobile] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState(today())
  const [requestId, setRequestId] = useState('')
  const [otp, setOtp] = useState('')
  const [hint, setHint] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try { await work() } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }

  const ready = /^[6-9]\d{9}$/.test(mobile) && from && to && from <= to
  const send = () => run(async () => {
    const sent = await post<{ requestId: string; devOtp?: string }>('/b2c/bills/lookup/send-otp', { mobile })
    setRequestId(sent.requestId)
    setOtp('')
    setHint(sent.devOtp ? `Test OTP: ${sent.devOtp}` : `OTP sent to ${mobile}.`)
  })
  const verify = () => run(async () => {
    const { lookupToken } = await post<{ lookupToken: string }>('/b2c/bills/lookup/verify-otp', { requestId, otp })
    onVerified({ mobile, from, to, lookupToken })
  })

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Mobile number" inputMode="numeric" maxLength={10} value={mobile} disabled={Boolean(requestId)}
          onChange={(event) => setMobile(event.target.value.replace(/\D/g, ''))} />
        <Field label="From date" type="date" max={to || today()} value={from} disabled={Boolean(requestId)} onChange={(event) => setFrom(event.target.value)} />
        <Field label="To date" type="date" max={today()} value={to} disabled={Boolean(requestId)} onChange={(event) => setTo(event.target.value)} />
      </div>
      {!requestId ? (
        <Button type="button" disabled={!ready || busy} onClick={send}>Send OTP</Button>
      ) : (
        <>
          <Field label="OTP sent to the mobile number" inputMode="numeric" maxLength={6} autoComplete="one-time-code" value={otp}
            onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))} />
          {hint && <p className="text-sm text-muted" role="status">{hint}</p>}
          <div className="flex flex-wrap gap-3">
            <Button type="button" disabled={otp.length !== 6 || busy} onClick={verify}>Verify OTP & {action}</Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => { setRequestId(''); setHint('') }}>Change number or dates</Button>
          </div>
        </>
      )}
      <LiveStatus error={error} />
    </div>
  )
}
