import { ArrowRight, Lock, Mail, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthButton, AuthField, AuthTabs, Divider, GoogleButton } from './AuthUi'
import AuthLayout from './AuthLayout'

export default function LoginPage() {
  const [mode, setMode] = useState<'email' | 'phone'>('email')
  return (
    <AuthLayout title="Welcome back" subtitle="Login to manage your trips and payments." next="/account">
      <AuthTabs
        value={mode}
        onChange={setMode}
        tabs={[
          { id: 'email', label: 'Login with Email', icon: <Mail /> },
          { id: 'phone', label: 'Login with Phone', icon: <Smartphone /> },
        ]}
      />
      {mode === 'email' ? (
        <AuthField key="email" icon={<Mail />} type="email" placeholder="Enter your Email Address" defaultValue="aarav.sharma@example.com" autoComplete="username" required />
      ) : (
        <AuthField key="phone" icon={<Smartphone />} type="tel" placeholder="Enter your Mobile Number" defaultValue="+91 98765 43210" autoComplete="tel" required />
      )}
      <AuthField icon={<Lock />} type="password" placeholder="Enter Password" defaultValue="demo-pass1" autoComplete="current-password" required />
      <div className="flex justify-between text-sm font-semibold text-[#2f55d4]">
        <Link to="/verify-identity" className="hover:underline">Login with OTP</Link>
        <Link to="/forgot-password" className="hover:underline">Forgot Password?</Link>
      </div>
      <AuthButton type="submit">Login <ArrowRight className="size-4" /></AuthButton>
      <Divider />
      <GoogleButton />
      <p className="text-center text-sm font-medium text-[#3d4f82]">
        New to Two2Pay? <Link to="/signup" className="font-bold text-[#2f55d4] hover:underline">Sign Up</Link>
      </p>
      <p className="text-center text-[0.6875rem] text-muted">By continuing, you agree to our Terms &amp; Privacy Policy.</p>
    </AuthLayout>
  )
}
