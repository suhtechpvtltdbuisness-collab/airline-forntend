import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useBooking } from '../../context/BookingContext'
import BusLayout from './BusLayout'
import SeatMap from './SeatMap'

export default function SeatsPage() {
  const { seat, passenger, update } = useBooking()
  const navigate = useNavigate()

  return (
    <BusLayout title="Choose your seat" subtitle="Zingbus · Delhi → Jaipur · 05 Dec 2026 · Lower deck">
      <Card title="Seat map · Lower deck">
        <p className="flex flex-wrap gap-4 text-sm font-semibold text-muted">
          <span>Available □</span><span>Selected ■</span><span>Booked ▧</span><span>Female ♀</span>
        </p>
        <p className="my-4 flex gap-11 text-xs text-muted"><span>Front of bus&nbsp; ↑</span><span>Driver</span></p>
        <SeatMap selected={seat} gender={passenger.gender} onSelect={(value) => update({ seat: value })} />
        <p className={seat ? 'my-4 text-xl font-semibold text-brand' : 'my-4 text-muted'}>
          {seat ? `Selected: ${seat} · Lower sleeper · ₹899` : 'Choose an available seat to continue.'}
        </p>
        <Button disabled={!seat} onClick={() => navigate('/buses/boarding')}>Continue to Boarding</Button>
      </Card>
    </BusLayout>
  )
}
