import { ArrowRight, Lock, Mail, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthButton, AuthField, AuthTabs, Divider, GoogleButton } from './AuthUi'
import AuthLayout from './AuthLayout'

export default function SignupPage() {
  const [mode, setMode] = useState<'email' | 'phone'>('email')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const mismatch = (input: HTMLInputElement | null) => input?.setCustomValidity(confirm === password ? '' : 'Passwords do not match')

  return (
    <AuthLayout title="Create Account" subtitle="Get started with Two2Pay" next="/verify">
      <AuthTabs
        value={mode}
        onChange={setMode}
        tabs={[
          { id: 'email', label: 'Sign Up with Email', icon: <Mail /> },
          { id: 'phone', label: 'Sign Up with Phone', icon: <Smartphone /> },
        ]}
      />
      {mode === 'email' ? (
        <AuthField key="email" icon={<Mail />} type="email" placeholder="Enter your Email Address" autoComplete="email" required />
      ) : (
        <AuthField key="phone" icon={<Smartphone />} type="tel" placeholder="Enter your Mobile Number" autoComplete="tel" required />
      )}
      <AuthField icon={<Lock />} type="password" placeholder="Create Password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
      <AuthField icon={<Lock />} type="password" placeholder="Confirm Password" ref={mismatch} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
      <AuthButton type="submit">Create Account <ArrowRight className="size-4" /></AuthButton>
      <Divider />
      <GoogleButton />
      <label className="flex items-center justify-center gap-2 text-sm text-[#3d4f82]">
        <input type="checkbox" required defaultChecked className="size-4" /> I agree to the <span className="font-semibold text-[#2f55d4] underline">Terms &amp; Privacy Policy</span>
      </label>
      <p className="text-center text-sm font-medium text-[#3d4f82]">
        Already have an account? <Link to="/login" className="font-bold text-[#2f55d4] hover:underline">Login</Link>
      </p>
    </AuthLayout>
  )
}
