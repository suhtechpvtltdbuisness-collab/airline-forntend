import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { buses } from '../../data/buses'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'
import BusCard from './BusCard'
import BusLayout from './BusLayout'

const filters = [['AC', true], ['Non-AC', false], ['Sleeper', true], ['Seater', false]] as const

interface LiveBus extends Priced { quoteId: string; operator?: string; busType?: string; departureTime?: string; arrivalTime?: string; boardingPoints?: unknown[]; droppingPoints?: unknown[] }

export default function BusResultsPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [from, to, date] = ['from', 'to', 'date'].map((key) => params.get(key) ?? '')
  const searched = Boolean(from && to && date)
  const { data, error } = useApi<LiveBus[]>(searched ? `/b2c/buses/search?${new URLSearchParams({ from, to, date })}` : '/b2c/buses/cities')
  const results = searched ? data : null

  return (
    <BusLayout title={searched ? `Buses from ${from} to ${to}` : 'Buses from Delhi to Jaipur'} subtitle={results ? `${date} · ${results.length} buses found` : 'Sample results · Prices shown per seat'}>
      {searched && <LiveStatus loading={!data && !error} error={error} sample />}
      <Card title="Filter your journey">
        <div className="flex flex-wrap gap-3 text-navy">
          {filters.map(([label, checked]) => (
            <label key={label} className="inline-flex items-center gap-1">
              <input type="checkbox" defaultChecked={checked} /> {label}
            </label>
          ))}
        </div>
        <p className="leading-[1.375rem] text-navy">Departure: Evening / Night · Price: ₹500–₹2,000</p>
      </Card>
      {results?.map((bus) => (
        <Card lift key={bus.quoteId} title={[bus.operator ?? 'Bus', bus.busType].filter(Boolean).join(' · ')}>
          <p className="text-xl font-semibold text-navy">{from} {bus.departureTime} → {to} {bus.arrivalTime}</p>
          {rupees(bus) !== undefined && <p className="mt-4 text-xl font-semibold text-brand">{inr(rupees(bus)!)} / seat</p>}
          <Button className="mt-4" onClick={() => navigate(`/buses/book?quote=${encodeURIComponent(bus.quoteId)}`, { state: { boarding: bus.boardingPoints, dropping: bus.droppingPoints } })}>Select Seats</Button>
        </Card>
      ))}
      {!results && buses.map((bus, index) => (
        <BusCard key={bus.id} bus={bus}>
          <Button to={index === 0 ? '/buses/seats' : undefined} disabled={index > 0} className="mt-4">
            {index === 0 ? 'Select Seats' : 'Sample option'}
          </Button>
        </BusCard>
      ))}
    </BusLayout>
  )
}
