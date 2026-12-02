import { Lock } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { AuthButton, AuthField } from './AuthUi'
import AuthLayout from './AuthLayout'

export default function OtpPage({ title }: { title: string }) {
  const [params] = useSearchParams()
  const next = params.get('reset') ? '/reset-password' : '/account'

  return (
    <AuthLayout title={title} subtitle="Enter the 6-digit OTP sent to +91 ••••• 43210." next={next}>
      <AuthField icon={<Lock />} placeholder="One-time password" defaultValue="123456" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" required />
      <p className="text-xs text-muted">Code expires in 02:00 · Demo verification code</p>
      <AuthButton type="submit">Verify &amp; Continue</AuthButton>
      <AuthButton variant="outline">Resend OTP</AuthButton>
      <AuthButton variant="outline" to="/signup">Change Mobile Number</AuthButton>
    </AuthLayout>
  )
}
