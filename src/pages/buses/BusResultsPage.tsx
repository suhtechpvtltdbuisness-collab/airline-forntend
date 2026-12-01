import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { buses } from '../../data/buses'
import BusCard from './BusCard'
import BusLayout from './BusLayout'

const filters = [['AC', true], ['Non-AC', false], ['Sleeper', true], ['Seater', false]] as const

export default function BusResultsPage() {
  return (
    <BusLayout title="Buses from Delhi to Jaipur" subtitle="05 Dec 2026 · 18 buses found · Prices shown per seat">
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
      {buses.map((bus, index) => (
        <BusCard key={bus.id} bus={bus}>
          <Button to={index === 0 ? '/buses/seats' : undefined} disabled={index > 0} className="mt-4">
            {index === 0 ? 'Select Seats' : 'Sample option'}
          </Button>
        </BusCard>
      ))}
    </BusLayout>
  )
}
