import { Mail } from 'lucide-react'
import { AuthButton, AuthField } from './AuthUi'
import AuthLayout from './AuthLayout'

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Forgot your password?" subtitle="We’ll help you get back to your account." next="/verify-identity?reset=1">
      <AuthField icon={<Mail />} placeholder="Mobile number / Email" defaultValue="aarav.sharma@example.com" required />
      <AuthButton type="submit">Send Reset OTP</AuthButton>
      <AuthButton variant="outline" to="/login">Back to Login</AuthButton>
    </AuthLayout>
  )
}
