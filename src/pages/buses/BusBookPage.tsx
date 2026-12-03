import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import Travellers from '../../components/ui/Travellers'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { readContact, readTravellers } from '../../lib/booking'
import { useApi } from '../../lib/useApi'

// The seat map and boarding point formats are not documented, so common shapes are accepted
// and the field falls back to free text when none matches.
type Item = string | { name?: string; seat?: string; number?: string; available?: boolean; booked?: boolean }

const labels = (items: unknown) =>
  Array.isArray(items)
    ? (items as Item[]).flatMap((item) => {
        if (typeof item === 'string') return item
        if (item.available === false || item.booked) return []
        return item.seat ?? item.number ?? item.name ?? []
      })
    : []

function Choice({ label, name, options }: { label: string; name: string; options: string[] }) {
  return options.length
    ? <Field key="list" label={label} name={name} options={options} />
    : <Field key="text" label={label} name={name} required />
}

export default function BusBookPage() {
  const quoteId = useSearchParams()[0].get('quote') ?? ''
  const points = (useLocation().state ?? {}) as { boarding?: unknown; dropping?: unknown }
  const { data, error } = useApi<{ seats?: Item[] } | Item[]>(`/b2c/buses/seats/${encodeURIComponent(quoteId)}`)
  const seats = labels(Array.isArray(data) ? data : data?.seats)
  const { status } = useAuth()
  const navigate = useNavigate()
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  const book = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const [traveller] = readTravellers(form, 1)
    const body = {
      quoteId,
      boardingPoint: String(form.get('boardingPoint')),
      droppingPoint: String(form.get('droppingPoint')),
      passengers: [{ ...traveller, seat: String(form.get('seat')) }],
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
    <PageLayout title="Book your seat" subtitle="Choose a seat, boarding point and passenger." crumbs={[{ label: 'Home', to: '/' }, { label: 'Buses', to: '/buses' }, { label: 'Book' }]}>
      <LiveStatus loading={!data && !error} error={error} />
      <form onSubmit={book} className="space-y-4">
        <Card title="Seat and points">
          <div className="grid gap-4 sm:grid-cols-2">
            <Choice label="Seat" name="seat" options={seats} />
            <Choice label="Boarding point" name="boardingPoint" options={labels(points.boarding)} />
            <Choice label="Dropping point" name="droppingPoint" options={labels(points.dropping)} />
          </div>
        </Card>
        <Travellers count={1} />
        <LiveStatus error={failure} />
        {status === 'authed' ? <Button type="submit" disabled={busy || !data}>Hold Seat and Book</Button> : <Button to="/login">Sign in to book</Button>}
      </form>
    </PageLayout>
  )
}
