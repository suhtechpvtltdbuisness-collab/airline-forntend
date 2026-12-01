import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import AccountLayout from './AccountLayout'

export default function CancelReceivedPage() {
  return (
    <AccountLayout trail title="Cancellation request received" subtitle="Your request is with our support team.">
      <Card title="Request CN-261130">
        <p className="text-xl/7 font-semibold text-navy">Booking T2P-FL-261205<br />Requested 30 Nov 2026 · 17:45 IST<br />Status: Pending review</p>
        <p className="my-4 text-muted">Your booking remains confirmed until cancellation is approved. We will confirm the final refundable amount before processing.</p>
        <Button to="/account/refund">Track Refund</Button>
      </Card>
    </AccountLayout>
  )
}
