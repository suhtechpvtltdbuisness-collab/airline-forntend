import { useSearchParams } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { cabinApi, cabinFromCode, cabinLabel, cabinNotice, cabinParam, readTripCabins } from '../../lib/cabin'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'

interface LiveFlight extends Priced { quoteId: string; airline?: string; flightNumber?: string; departureAt?: string; arrivalAt?: string; cabinClass?: string }

const time = (value?: string) => (value ? new Date(value).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }) : '')

export default function LiveResults() {
  const [params] = useSearchParams()
  const [from, to, date, back] = ['from', 'to', 'date', 'return'].map((key) => params.get(key) ?? '')
  const passengers = new URLSearchParams({ adults: params.get('adults') ?? '1', children: params.get('children') ?? '0' })
  const cabins = readTripCabins(params)
  const returning = params.get('leg') === 'return'
  const { data, error } = useApi<LiveFlight[]>(`/b2c/flights/search?${new URLSearchParams({ from, to, date, ...cabinParam(cabins.current) })}`)

  return (
    <PageLayout title={`Flights from ${from} to ${to}`} subtitle={`${date} · ${cabins.summary}`} crumbs={[{ label: 'Home', to: '/' }, { label: 'Flights', to: '/flights' }, { label: 'Results' }]}>
      <LiveStatus loading={!data && !error} error={error} />
      {data && !data.length && <p className="text-muted">No flights found for this date.</p>}
      {!cabinApi && Boolean(data?.length) && <p className="text-xs text-muted">{cabinNotice}</p>}
      {data?.map((flight) => (
        <Card lift key={flight.quoteId} title={[flight.airline ?? 'Flight', flight.flightNumber].filter(Boolean).join(' · ')}>
          <p className="text-xl font-semibold text-navy">{from} {time(flight.departureAt)} → {to} {time(flight.arrivalAt)}</p>
          <p className="mt-2 text-sm text-muted">{returning ? 'Return' : 'Departure'} · {cabinFromCode(flight.cabinClass) || cabinLabel(cabins.current)}</p>
          {rupees(flight) !== undefined && <p className="my-4 text-xl font-semibold text-brand">{inr(rupees(flight)!)} / adult</p>}
          <Button to={`/flights/seats?quote=${encodeURIComponent(flight.quoteId)}&${passengers}&${new URLSearchParams(cabins.query)}`}>Select Seats</Button>
        </Card>
      ))}
      {back && !returning && <Button variant="outline" to={`/flights/results?${new URLSearchParams({ from: to, to: from, date: back, ...Object.fromEntries(passengers), ...cabins.query, leg: 'return' })}`}>Search Return Flights</Button>}
      <Button variant="outline" to="/flights">Change Search</Button>
    </PageLayout>
  )
}
