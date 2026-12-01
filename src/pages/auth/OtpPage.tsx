import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import AuthLayout from './AuthLayout'

export default function OtpPage({ title }: { title: string }) {
  const [params] = useSearchParams()
  const next = params.get('reset') ? '/reset-password' : '/account'

  return (
    <AuthLayout title={title} subtitle="Enter the 6-digit OTP sent to +91 ••••• 43210." next={next}>
      <Field label="One-time password" defaultValue="123456" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" required />
      <p className="text-xs text-muted">Code expires in 02:00 · Demo verification code</p>
      <Button type="submit">Verify & Continue</Button>
      <Button variant="outline">Resend OTP</Button>
      <Button variant="outline" to="/signup">Change Mobile Number</Button>
    </AuthLayout>
  )
}
