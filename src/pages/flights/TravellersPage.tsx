import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import type { Traveller } from '../../types/booking'
import { formValues } from '../../utils/form'
import FlightLayout from './FlightLayout'

export default function TravellersPage() {
  const { traveller, update } = useBooking()
  const navigate = useNavigate()
  const submit = (event: FormEvent<HTMLFormElement>) => {
    update({ traveller: formValues<Traveller>(event) })
    navigate('/flights/seats')
  }

  return (
    <FlightLayout title="Who’s travelling?" subtitle="Enter names exactly as they appear on government-issued ID.">
      <form onSubmit={submit} className="space-y-4">
        <Card title="Adult 1 · Primary traveller">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" defaultValue={traveller.name} required />
            <Field label="Gender" name="gender" defaultValue={traveller.gender} options={['Male', 'Female', 'Other']} />
            <Field label="Date of birth" name="dob" type="date" max={new Date().toLocaleDateString('en-CA')} defaultValue={traveller.dob} required />
            <Field label="Traveller type" name="type" defaultValue={traveller.type} options={['Adult', 'Child', 'Infant']} />
          </div>
          <p className="mt-4 text-xs text-muted">Children: 2–11 years · Infants: under 2 years.</p>
        </Card>
        <Card title="Contact details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email address" name="email" type="email" defaultValue={traveller.email} required />
            <Field label="Mobile number" name="mobile" type="tel" defaultValue={traveller.mobile} required />
          </div>
          <p className="my-4 text-xs text-muted">Your ticket and booking updates will be sent here.</p>
          <Button type="submit">Continue to Seat Selection</Button>
        </Card>
      </form>
    </FlightLayout>
  )
}
