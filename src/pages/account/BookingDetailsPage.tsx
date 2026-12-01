import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import { useTrip } from '../flights/useTrip'
import AccountLayout from './AccountLayout'

export default function BookingDetailsPage() {
  const { roundTrip, bookingId, pnr, total } = useTrip()
  return (
    <AccountLayout trail title="Booking details" subtitle={`Flight booking ${bookingId} · Confirmed`}>
      <Card title="New Delhi → Mumbai">
        <p className="text-xl/7 font-semibold text-navy">
          05 December 2026<br />IndiGo · 6E 2031 · Economy<br />08:00 DEL → 10:10 BOM · Non-stop<br />
          {roundTrip && <>Return 12 Dec 2026 · 17:00 BOM → 19:10 DEL<br /></>}PNR {pnr}
        </p>
        <p className="my-4 leading-[1.375rem]">Aarav Sharma · Adult · Male<br />Cabin 7kg · Check-in 15kg<br />Paid {inr(total)} · 30 Nov 2026</p>
        <div className={roundTrip ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
          <Button to="/account/ticket">Download Ticket</Button>
          {!roundTrip && <Button variant="outline" to="/account/cancel">Request Cancellation</Button>}
        </div>
        <Button variant="outline" to="/help/contact" className="mt-4">Contact Support</Button>
      </Card>
    </AccountLayout>
  )
}
