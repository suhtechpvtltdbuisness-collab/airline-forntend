import HostedPayment from '../../components/ui/HostedPayment'
import { busBookingId } from '../../data/buses'
import { useBooking } from '../../context/BookingContext'
import BusLayout from './BusLayout'

export default function BusPaymentPage() {
  const { seat } = useBooking()
  return (
    <BusLayout title="Secure bus payment" subtitle="Complete payment on the hosted CCAvenue page.">
      <HostedPayment heading="Pay ₹944 securely" next="/buses/ticket" back="/buses/review">
        <p>Merchant: TWO2PAY PRIVATE LIMITED<br />Reference: {busBookingId}<br />Seat: {seat} · Delhi → Jaipur</p>
        <p className="text-muted">CCAvenue presents available payment methods. Never share a card CVV, UPI PIN or banking OTP with Two2Pay support.</p>
      </HostedPayment>
    </BusLayout>
  )
}
