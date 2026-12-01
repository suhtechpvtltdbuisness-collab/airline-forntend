import { useState } from 'react'
import Button from '../../components/ui/Button'
import Field from '../../components/ui/Field'
import AuthLayout from './AuthLayout'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const mismatch = (input: HTMLInputElement | null) => input?.setCustomValidity(confirm === password ? '' : 'Passwords do not match')

  return (
    <AuthLayout title="Set a new password" subtitle="Choose a strong password you haven’t used before." next="/login">
      <Field label="New password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} pattern="(?=.*[A-Za-z])(?=.*[0-9]).{8,}" required />
      <Field label="Confirm password" type="password" ref={mismatch} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
      <p className="text-xs text-muted">Use at least 8 characters with a mix of letters and numbers.</p>
      <Button type="submit">Save Password</Button>
      <Button variant="outline" to="/login">Back to Login</Button>
    </AuthLayout>
  )
}
