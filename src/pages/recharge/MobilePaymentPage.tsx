import HostedPayment from '../../components/ui/HostedPayment'
import { useBooking } from '../../context/BookingContext'
import RechargeLayout from './RechargeLayout'

export default function MobilePaymentPage() {
  const { mobile } = useBooking()
  return (
    <RechargeLayout title="Secure recharge payment" subtitle="Complete payment with our hosted payment partner.">
      <HostedPayment heading="Pay ₹299 securely" next="/recharge/mobile/success">
        <p>Merchant: TWO2PAY PRIVATE LIMITED<br />Order: T2P-RC-261130<br />Recharge: {mobile.operator} · {mobile.number}</p>
        <p className="text-muted">Available payment methods are shown by CCAvenue. Two2Pay does not collect card data, CVV, UPI PIN or banking OTP.</p>
      </HostedPayment>
    </RechargeLayout>
  )
}
