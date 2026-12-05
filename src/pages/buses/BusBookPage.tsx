import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import Travellers from '../../components/ui/Travellers'
import { toggleSeat } from '../../components/ui/SeatTile'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { readContact, readTravellers } from '../../lib/booking'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'
import SeatMap from './SeatMap'

// Boarding point formats are not documented, so names or { name } objects are accepted
// and the field falls back to free text when neither matches.
const labels = (items: unknown) =>
  Array.isArray(items) ? (items as (string | { name?: string })[]).flatMap((item) => (typeof item === 'string' ? item : item.name ?? [])) : []

interface ApiSeat { number: string; farePaise: number; available: boolean }

// The booking API accepts at most six passengers.
const maxSeats = 6

function Choice({ label, name, options }: { label: string; name: string; options: string[] }) {
  return options.length
    ? <Field key="list" label={label} name={name} options={options} />
    : <Field key="text" label={label} name={name} required />
}

export default function BusBookPage() {
  const quoteId = useSearchParams()[0].get('quote') ?? ''
  const points = (useLocation().state ?? {}) as { boarding?: unknown; dropping?: unknown }
  const { data, error } = useApi<ApiSeat[]>(`/b2c/buses/seats/${encodeURIComponent(quoteId)}`)
  const seats = (data ?? []).map((seat) => ({ number: seat.number, fare: seat.farePaise / 100, booked: !seat.available }))
  const [chosen, setChosen] = useState<string[]>([])
  const total = seats.reduce((sum, seat) => (chosen.includes(seat.number) ? sum + seat.fare : sum), 0)
  const { status } = useAuth()
  const navigate = useNavigate()
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  const book = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = {
      quoteId,
      boardingPoint: String(form.get('boardingPoint')),
      droppingPoint: String(form.get('droppingPoint')),
      passengers: readTravellers(form, chosen.length).map((traveller, index) => ({ ...traveller, seat: chosen[index] })),
      contact: readContact(form),
    }
    setBusy(true)
    setFailure('')
    try {
      const order = await customerClient.call<{ id: string }>('/b2c/buses/bookings', { method: 'POST', auth: true, body })
      navigate(`/account/orders/${encodeURIComponent(order.id)}`)
    } catch (problem) {
      setFailure(errorText(problem))
      setBusy(false)
    }
  }

  return (
    <PageLayout title="Select your seat" subtitle="Choose up to 6 seats, then your boarding point and passengers." crumbs={[{ label: 'Home', to: '/' }, { label: 'Buses', to: '/buses' }, { label: 'Book' }]}>
      <LiveStatus loading={!data && !error} error={error} />
      <form onSubmit={book} className="space-y-4">
        <Card title="Seat map">
          <SeatMap seats={seats} selected={chosen} onToggle={(seat) => setChosen(chosen.includes(seat) || chosen.length < maxSeats ? toggleSeat(chosen, seat, maxSeats) : chosen)} />
          <p role="status" className="mt-4 text-xl font-semibold text-brand">{chosen.length ? `Selected: ${chosen.join(', ')} · ${inr(total)}` : data && !seats.length ? 'No seats are listed for this bus.' : 'Choose a seat to continue.'}</p>
        </Card>
        <Card title="Boarding and dropping">
          <div className="grid gap-4 sm:grid-cols-2">
            <Choice label="Boarding point" name="boardingPoint" options={labels(points.boarding)} />
            <Choice label="Dropping point" name="droppingPoint" options={labels(points.dropping)} />
          </div>
        </Card>
        {chosen.length > 0 && <Travellers count={chosen.length} />}
        <LiveStatus error={failure} />
        {status === 'authed' ? <Button type="submit" disabled={busy || !chosen.length}>Hold Seat and Book</Button> : <Button to="/login">Sign in to book</Button>}
      </form>
    </PageLayout>
  )
}
