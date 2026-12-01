import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import type { bookingViews } from '../../data/account'

export default function BookingList({ view }: { view: keyof typeof bookingViews }) {
  if (view === 'completed') {
    return (
      <Card title="Completed · Mumbai → Goa">
        <p className="leading-[1.375rem]">18 November 2026 · IndiGo 6E 720<br />Booking T2P-FL-261118 · Paid ₹4,150</p>
        <p className="my-4 text-sm font-semibold text-brand">Your journey is complete.</p>
        <Button to="/flights">Book Again</Button>
      </Card>
    )
  }
  if (view === 'cancelled') {
    return (
      <Card title="Cancelled · Bangalore → Hyderabad">
        <p className="leading-[1.375rem] text-muted">10 November 2026 · Booking T2P-FL-261110<br />Cancellation reference CN-261108</p>
        <p className="my-4 text-sm font-semibold text-brand">Refund completed · ₹2,100 · 14 Nov 2026</p>
        <Button variant="outline" to="/account/refund/completed">View Refund Status</Button>
      </Card>
    )
  }
  return (
    <>
      <Card title="Confirmed · New Delhi → Mumbai">
        <p className="mb-4 leading-[1.375rem]">IndiGo 6E 2031 · 05 Dec 2026 · 08:00–10:10<br />Booking T2P-FL-261205 · PNR Q7LM2K<br />Aarav Sharma · Paid ₹5,420</p>
        <Button to="/account/bookings/flight">View Booking</Button>
      </Card>
      <Card title="Confirmed · Delhi → Jaipur">
        <p className="mb-4 leading-[1.375rem]">Zingbus · 05 Dec 2026 · 22:00<br />Seat L7 · Paid ₹944</p>
        <Button variant="outline" to="/buses/ticket">View Bus Booking</Button>
      </Card>
    </>
  )
}
