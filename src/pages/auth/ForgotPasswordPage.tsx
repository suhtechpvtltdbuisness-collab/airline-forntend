import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import AuthLayout from './AuthLayout'

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Forgot your password?" subtitle="We’ll help you get back to your account." next="/verify-identity?reset=1">
      <Field label="Mobile number / Email" defaultValue="aarav.sharma@example.com" required />
      <Button type="submit">Send Reset OTP</Button>
      <Button variant="outline" to="/login">Back to Login</Button>
    </AuthLayout>
  )
}
