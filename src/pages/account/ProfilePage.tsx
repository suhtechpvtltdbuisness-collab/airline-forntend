import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useAuth } from '../../context/AuthContext'
import { ApiError } from '../../lib/api'
import AccountLayout from './AccountLayout'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)
  const [saving, setSaving] = useState(false)

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? '').trim()
    setSaving(true)
    setNotice(null)
    try {
      await updateProfile({ firstName: text('firstName'), lastName: text('lastName'), ...(text('email') && { email: text('email') }) })
      setNotice({ ok: true, text: 'Profile saved.' })
    } catch (error) {
      setNotice({ ok: false, text: error instanceof ApiError ? error.message : 'Could not save your profile. Please try again.' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <AccountLayout title="My Profile" subtitle="Keep your contact details up to date.">
      <Card title="Personal information">
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Field label="First name" name="firstName" defaultValue={user?.firstName ?? ''} required />
          <Field label="Last name" name="lastName" defaultValue={user?.lastName ?? ''} required />
          <Field label="Email" name="email" type="email" defaultValue={user?.email ?? ''} className="sm:col-span-2" />
          <Field label="Mobile" name="mobile" type="tel" value={`${user?.countryCode ?? '+91'} ${user?.mobile ?? ''}`} readOnly className="sm:col-span-2" />
          {notice && <p role="status" className={`sm:col-span-2 text-sm font-semibold ${notice.ok ? 'text-brand' : 'text-red-600'}`}>{notice.text}</p>}
          <Button type="submit" disabled={saving} className="sm:col-span-2">{saving ? 'Saving…' : 'Save Profile'}</Button>
        </form>
      </Card>
      <Card title="Account security">
        <p className="text-muted">You sign in with a one-time code sent to your verified mobile number, so there is no password to manage. To change your number, contact support.</p>
      </Card>
    </AccountLayout>
  )
}
