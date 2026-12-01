import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import TicketActions from '../../components/ui/TicketActions'
import { boardingPoints, busBookingId, droppingPoints } from '../../data/buses'
import { useBooking } from '../../context/BookingContext'
import BusLayout from './BusLayout'

export default function BusTicketPage() {
  const { passenger, seat, boarding, dropping } = useBooking()
  return (
    <BusLayout title="Your bus ticket is confirmed" subtitle="You’re ready for the road.">
      <Card title="✓ Booking confirmed">
        <p className="mb-4 text-xl font-semibold text-brand">Booking ID&nbsp; {busBookingId}</p>
        <p className="leading-[1.375rem]">
          Zingbus · AC Sleeper · Seat {seat}<br />Delhi 22:00 → Jaipur 04:00 (+1 day)<br />Departure: 05 Dec · Arrival: 06 Dec 2026<br />
          {passenger.name} · {passenger.age} · {passenger.gender}
        </p>
        <p className="my-4 leading-[1.375rem] text-muted">
          Boarding: {boardingPoints[boarding].name}<br />Dropping: {droppingPoints[dropping].name}<br />Paid: ₹944
        </p>
        <TicketActions />
        <Button variant="outline" to="/" className="mt-4">Back to Home</Button>
      </Card>
    </BusLayout>
  )
}
