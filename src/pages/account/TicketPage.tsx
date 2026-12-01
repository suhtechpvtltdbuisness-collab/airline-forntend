import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import { useTrip } from '../flights/useTrip'
import AccountLayout from './AccountLayout'

export default function TicketPage() {
  const { roundTrip, bookingId, pnr, total } = useTrip()
  return (
    <AccountLayout trail title="Your flight ticket" subtitle="A copy of your confirmed itinerary.">
      <Card title="E-TICKET · TWO2PAY PRIVATE LIMITED">
        <p className="text-[1.75rem]/9 font-bold text-brand">CONFIRMED · PNR {pnr}</p>
        <p className="my-4 text-xl/7 font-semibold text-navy">
          New Delhi (DEL) → Mumbai (BOM)<br />05 December 2026 · 08:00 → 10:10<br />IndiGo 6E 2031 · Economy · Non-stop
          {roundTrip && <><br />Return 12 Dec 2026 · 17:00 → 19:10</>}
        </p>
        <p className="leading-[1.375rem]">Passenger&nbsp; Aarav Sharma · Adult<br />Baggage&nbsp; 7kg cabin · 15kg check-in<br />Booking ID&nbsp; {bookingId}<br />Paid&nbsp; {inr(total)}</p>
        <p className="my-4 text-muted">Carry a valid government-issued photo ID and check the airline’s travel requirements. This prototype ticket is for demonstration only.</p>
        <Button variant="outline" to="/account/bookings/flight">Back to Booking</Button>
      </Card>
    </AccountLayout>
  )
}
