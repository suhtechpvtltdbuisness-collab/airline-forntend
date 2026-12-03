import { useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'

interface LiveFlight extends Priced { quoteId: string; airline?: string; flightNumber?: string; departureTime?: string; arrivalTime?: string }

export default function LiveResults() {
  const [params] = useSearchParams()
  const [from, to, date, back] = ['from', 'to', 'date', 'return'].map((key) => params.get(key) ?? '')
  const { data, error } = useApi<LiveFlight[]>(`/b2c/flights/search?${new URLSearchParams({ from, to, date })}`)
  const passengers = new URLSearchParams({ adults: params.get('adults') ?? '1', children: params.get('children') ?? '0' })

  return (
    <PageLayout title={`Flights from ${from} to ${to}`} subtitle={date} crumbs={[{ label: 'Home', to: '/' }, { label: 'Flights', to: '/flights' }, { label: 'Results' }]}>
      <LiveStatus loading={!data && !error} error={error} />
      {data && !data.length && <p className="text-muted">No flights found for this date.</p>}
      {data?.map((flight) => (
        <Card lift key={flight.quoteId} title={[flight.airline ?? 'Flight', flight.flightNumber].filter(Boolean).join(' · ')}>
          <p className="text-xl font-semibold text-navy">{from} {flight.departureTime} → {to} {flight.arrivalTime}</p>
          {rupees(flight) !== undefined && <p className="my-4 text-xl font-semibold text-brand">{inr(rupees(flight)!)} / adult</p>}
          <Button to={`/flights/book?quote=${encodeURIComponent(flight.quoteId)}&${passengers}`}>Book Now</Button>
        </Card>
      ))}
      {back && <Button variant="outline" to={`/flights/results?${new URLSearchParams({ from: to, to: from, date: back, ...Object.fromEntries(passengers) })}`}>Search Return Flights</Button>}
      <Button variant="outline" to="/flights">Change Search</Button>
    </PageLayout>
  )
}
