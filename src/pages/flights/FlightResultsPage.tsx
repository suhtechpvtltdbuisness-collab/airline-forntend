import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { flights } from '../../data/flights'
import FlightCard from './FlightCard'
import FlightFilters from './FlightFilters'
import FlightLayout from './FlightLayout'
import LiveResults from './LiveResults'
import { useTrip } from './useTrip'

const sorts = ['Recommended', 'Cheapest', 'Fastest'] as const

export default function FlightResultsPage() {
  const [params] = useSearchParams()
  return params.get('from') && params.get('to') && params.get('date') ? <LiveResults key={params.toString()} /> : <SampleResults />
}

function SampleResults() {
  const [sort, setSort] = useState<(typeof sorts)[number]>('Recommended')
  const { roundTrip, fareTotal, cabins } = useTrip()
  const sorted = [...flights].sort((a, b) =>
    sort === 'Cheapest' ? a.price - b.price : sort === 'Fastest' ? a.minutes - b.minutes : 0,
  )

  return (
    <FlightLayout title="Flights from New Delhi to Mumbai" subtitle={`05 Dec 2026 · 1 Adult · ${cabins} · 12 flights found`}>
      <FlightFilters />
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {sorts.map((name) => (
          <Button key={name} variant={sort === name ? 'primary' : 'outline'} aria-pressed={sort === name} onClick={() => setSort(name)}>{name}</Button>
        ))}
      </div>
      {sorted.map((flight) => {
        // Only the IndiGo fare is bookable in this prototype.
        const bookable = flight.id === flights[0].id
        return (
          <FlightCard key={flight.id} flight={flight} price={bookable && roundTrip ? fareTotal : flight.price}>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Button variant="outline" to={bookable ? '/flights/details' : undefined}>View Details</Button>
              <Button to={bookable ? '/flights/travellers' : undefined} disabled={!bookable}>{bookable ? 'Book Now' : 'Sample option'}</Button>
            </div>
          </FlightCard>
        )
      })}
    </FlightLayout>
  )
}
