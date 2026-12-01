import type { FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import type { Traveller } from '../../types/booking'
import { formValues } from '../../utils/form'
import AccountLayout from './AccountLayout'

export default function ProfilePage() {
  const { traveller, update } = useBooking()
  // Kept in memory only; there is no profile API yet.
  const save = (event: FormEvent<HTMLFormElement>) => update({ traveller: { ...traveller, ...formValues<Partial<Traveller>>(event) } })

  return (
    <AccountLayout title="My Profile" subtitle="Keep your contact details up to date.">
      <Card title="Personal information">
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="name" defaultValue={traveller.name} required />
          <Field label="Date of birth" name="dob" defaultValue={traveller.dob} required />
          <Field label="Email" name="email" type="email" defaultValue={traveller.email} required />
          <Field label="Mobile" name="mobile" type="tel" defaultValue={traveller.mobile} required />
          <Field label="Gender" name="gender" defaultValue={traveller.gender} className="sm:col-span-2" />
          <Button type="submit" className="sm:col-span-2">Save Profile</Button>
        </form>
      </Card>
      <Card title="Account security">
        <p className="mb-4 text-muted">Your mobile number is verified. For account changes, an additional verification may be required.</p>
        <Button variant="outline" to="/reset-password">Change Password</Button>
      </Card>
    </AccountLayout>
  )
}
