import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { useBooking } from '../../context/BookingContext'
import FlightLayout from './FlightLayout'

export default function FlightSearchPage() {
  const { roundTrip, update } = useBooking()
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/flights/results')
  }

  return (
    <FlightLayout title="Find your next flight" subtitle="Go further with simple search and clear fares.">
      <Card title="Where would you like to go?">
        <form onSubmit={submit}>
          <div className="mb-4 flex gap-6 text-sm font-semibold text-brand">
            {['One Way', 'Round Trip'].map((label, index) => (
              <label key={label} className="flex items-center gap-1">
                <input type="radio" name="trip" checked={roundTrip === Boolean(index)} onChange={() => update({ roundTrip: Boolean(index) })} /> {label}
              </label>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="From city" options={['New Delhi (DEL)']} />
            <Field label="To city" options={['Mumbai (BOM)']} />
            <Field label="Departure" options={['05 December 2026']} />
            <Field key={String(roundTrip)} label="Return" options={[roundTrip ? '12 December 2026' : 'Add return date']} />
            <Field label="Passengers" defaultValue="1 Adult · 0 Children · 0 Infants" required />
            <Field label="Travel class" options={['Economy', 'Premium Economy', 'Business', 'First Class']} />
          </div>
          <Button type="submit" className="mt-4">Search Flights</Button>
          <p className="mt-4 text-xs text-muted">Economy · Premium Economy · Business · First Class</p>
        </form>
      </Card>
      <Card title="Plan a little. Travel a lot.">
        <p className="text-muted">Compare fares, check baggage and review your trip before you pay.</p>
      </Card>
    </FlightLayout>
  )
}
