import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import AuthLayout from './AuthLayout'

export default function SignupPage() {
  return (
    <AuthLayout title="Create your account" subtitle="A simpler way to travel and pay starts here." next="/verify">
      <Field label="Full name" defaultValue="Aarav Sharma" autoComplete="name" required />
      <Field label="Mobile number" type="tel" defaultValue="+91 98765 43210" autoComplete="tel" required />
      <Field label="Email" type="email" defaultValue="aarav.sharma@example.com" autoComplete="email" required />
      <Field label="Create password" type="password" placeholder="At least 8 characters" minLength={8} autoComplete="new-password" required />
      <Button type="submit">Create Account</Button>
      <Button variant="outline" to="/login">Back to Login</Button>
    </AuthLayout>
  )
}
