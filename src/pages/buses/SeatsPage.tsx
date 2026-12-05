import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useBooking } from '../../context/BookingContext'
import { bookedSeats, femaleSeats, seats } from '../../data/buses'
import BusLayout from './BusLayout'
import SeatMap from './SeatMap'

export default function SeatsPage() {
  const { seat, passenger, update } = useBooking()
  const navigate = useNavigate()

  return (
    <BusLayout title="Choose your seat" subtitle="Zingbus · Delhi → Jaipur · 05 Dec 2026 · Lower deck">
      <Card title="Seat map · Lower deck">
        <SeatMap
          seats={seats.map((number) => ({ number, fare: 899, booked: bookedSeats.includes(number), female: femaleSeats.includes(number) }))}
          selected={seat ? [seat] : []}
          gender={passenger.gender}
          onToggle={(value) => update({ seat: value === seat ? null : value })}
        />
        <p className={seat ? 'my-4 text-xl font-semibold text-brand' : 'my-4 text-muted'}>
          {seat ? `Selected: ${seat} · Lower sleeper · ₹899` : 'Choose an available seat to continue.'}
        </p>
        <Button disabled={!seat} onClick={() => navigate('/buses/boarding')}>Continue to Boarding</Button>
      </Card>
    </BusLayout>
  )
}
