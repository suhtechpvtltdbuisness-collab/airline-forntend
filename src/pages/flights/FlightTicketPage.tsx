import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import TicketActions from '../../components/ui/TicketActions'
import { useBooking } from '../../context/BookingContext'
import { inr } from '../../utils/format'
import FlightCard from './FlightCard'
import FlightLayout from './FlightLayout'
import { useTrip } from './useTrip'

export default function FlightTicketPage() {
  const { traveller } = useBooking()
  const { total, bookingId, pnr } = useTrip()

  return (
    <FlightLayout title="You’re all booked!" subtitle="Your flight is confirmed. Keep your PNR handy for check-in.">
      <Card title="✓ Flight booking confirmed">
        <p className="text-xl/7 font-semibold text-brand">Booking ID&nbsp; {bookingId}<br />PNR&nbsp; {pnr}</p>
        <div className="my-4"><FlightCard price={total} /></div>
        <p className="mb-4 leading-[1.375rem] break-words">
          Traveller: {traveller.name} · {traveller.type}<br />Email: {traveller.email}<br />Payment received: {inr(total)} · 30 Nov 2026
        </p>
        <TicketActions />
      </Card>
      <Card title="Before you travel">
        <p className="mb-4 leading-[1.375rem] text-muted">
          Carry a valid photo ID. Arrive at the airport at least 2 hours before departure. Check airline guidance for final check-in and baggage requirements.
        </p>
        <Button variant="outline" to="/">Back to Home</Button>
      </Card>
    </FlightLayout>
  )
}
