import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import Travellers from '../../components/ui/Travellers'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { readContact, readTravellers } from '../../lib/booking'
import { cabinApi, cabinNotice, readTripCabins } from '../../lib/cabin'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'

export default function FlightBookPage() {
  const [params] = useSearchParams()
  const quoteId = params.get('quote') ?? ''
  const count = Math.min(9, Math.max(1, Number(params.get('adults') ?? 1) + Number(params.get('children') ?? 0)))
  const { data: fare, error } = useApi<Priced>(`/b2c/flights/fares/${encodeURIComponent(quoteId)}`)
  const { status } = useAuth()
  const navigate = useNavigate()
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)

  const book = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setFailure('')
    try {
      const order = await customerClient.call<{ id: string }>('/b2c/flights/bookings', { method: 'POST', auth: true, body: { quoteId, travellers: readTravellers(form, count), contact: readContact(form) } })
      navigate(`/account/orders/${encodeURIComponent(order.id)}`)
    } catch (problem) {
      setFailure(errorText(problem))
      setBusy(false)
    }
  }

  return (
    <PageLayout title="Book your flight" subtitle="Enter names exactly as they appear on government-issued ID." crumbs={[{ label: 'Home', to: '/' }, { label: 'Flights', to: '/flights' }, { label: 'Book' }]}>
      <Card title="Fare summary">
        <LiveStatus loading={!fare && !error} error={error} />
        {fare && rupees(fare) !== undefined && <p className="text-xl font-semibold text-brand">{inr(rupees(fare)!)}</p>}
        <p className="mt-3 text-sm font-semibold text-navy">{readTripCabins(params).summary}</p>
        {!cabinApi && <p className="mt-2 text-xs text-muted">{cabinNotice}</p>}
      </Card>
      <Card title="Seat preference">
        <p className="mb-2 font-semibold text-navy">{params.get('seats')?.replaceAll(',', ', ') || 'No seat chosen'}</p>
        <p className="mb-4 text-xs text-muted">Seats are not reserved with this booking.</p>
        <Button variant="outline" to={`/flights/seats?${params}`}>Change Seat</Button>
      </Card>
      <form onSubmit={book} className="space-y-4">
        <Travellers count={count} />
        <LiveStatus error={failure} />
        {status === 'authed' ? <Button type="submit" disabled={busy || !fare}>Create Booking</Button> : <Button to="/login">Sign in to book</Button>}
      </form>
    </PageLayout>
  )
}
