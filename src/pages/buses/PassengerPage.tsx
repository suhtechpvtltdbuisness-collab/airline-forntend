import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import type { Passenger } from '../../types/booking'
import { formValues } from '../../utils/form'
import BusLayout from './BusLayout'

export default function PassengerPage() {
  const { passenger, seat, update } = useBooking()
  const navigate = useNavigate()
  const submit = (event: FormEvent<HTMLFormElement>) => {
    update({ passenger: formValues<Passenger>(event) })
    navigate('/buses/review')
  }

  return (
    <BusLayout title="Passenger details" subtitle={`Add the passenger travelling in seat ${seat ?? '—'}.`}>
      <form onSubmit={submit} className="space-y-4">
        <Card title={`Passenger 1 · Seat ${seat ?? '—'}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" defaultValue={passenger.name} required />
            <Field label="Age" name="age" type="number" min={1} max={120} defaultValue={passenger.age} required />
            <Field label="Gender" name="gender" defaultValue={passenger.gender} options={['Male', 'Female', 'Other']} className="sm:col-span-2" />
          </div>
        </Card>
        <Card title="Contact information">
          <div className="space-y-4">
            <Field label="Mobile number" name="mobile" type="tel" defaultValue={passenger.mobile} required />
            <Field label="Email address" name="email" type="email" defaultValue={passenger.email} required />
            <Button type="submit">Review Bus Booking</Button>
          </div>
        </Card>
      </form>
    </BusLayout>
  )
}
