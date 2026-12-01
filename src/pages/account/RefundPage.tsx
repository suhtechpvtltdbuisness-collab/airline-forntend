import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { refunds } from '../../data/account'
import AccountLayout from './AccountLayout'

export default function RefundPage({ status }: { status: keyof typeof refunds }) {
  const { heading, booking, amount, steps } = refunds[status]
  return (
    <AccountLayout trail title="Refund status" subtitle="Track your cancellation and refund in one place.">
      <Card title={heading}>
        <p className="text-xl/7 font-semibold text-navy">Booking {booking}<br />{amount}</p>
        <ul className="my-4 leading-[1.375rem] text-muted">{steps.map((step) => <li key={step}>{step}</li>)}</ul>
        <p className="mb-4 text-muted">Approved refunds go to the original payment method. Timelines depend on the airline and payment provider.</p>
        <Button variant="outline" to="/help/contact">Contact Support</Button>
      </Card>
    </AccountLayout>
  )
}
