import HostedPayment from '../../components/ui/HostedPayment'
import { inr } from '../../utils/format'
import FlightLayout from './FlightLayout'
import { useTrip } from './useTrip'

export default function FlightPaymentPage() {
  const { total, bookingId } = useTrip()
  return (
    <FlightLayout title="Secure payment" subtitle="You’ll complete payment on the hosted CCAvenue page.">
      <HostedPayment heading="Your booking is ready for payment." next="/flights/ticket" back="/flights/review">
        <p className="text-muted">
          Pay {inr(total)} securely with CCAvenue. Available methods are presented by the payment provider. Two2Pay will not ask for your card details, CVV, UPI PIN or banking OTP.
        </p>
        <p>Merchant: TWO2PAY PRIVATE LIMITED<br />Reference: {bookingId}<br />Amount: {inr(total)}</p>
      </HostedPayment>
    </FlightLayout>
  )
}
