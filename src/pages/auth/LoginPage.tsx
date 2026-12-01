import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import AuthLayout from './AuthLayout'

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Login to manage your trips and payments." next="/account">
      <Field label="Mobile number / Email" defaultValue="aarav.sharma@example.com" autoComplete="username" required />
      <Field label="Password" type="password" defaultValue="demo-pass1" autoComplete="current-password" required />
      <Button type="submit">Login</Button>
      <Button variant="outline" to="/verify-identity">Login with OTP</Button>
      <Button variant="outline" to="/forgot-password">Forgot Password</Button>
      <p className="text-muted">New to Two2Pay?</p>
      <Button variant="outline" to="/signup">Sign Up</Button>
      <p className="text-xs text-muted">By continuing, you agree to our Terms & Privacy Policy.</p>
    </AuthLayout>
  )
}
