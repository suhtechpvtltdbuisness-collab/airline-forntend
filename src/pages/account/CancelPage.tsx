import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import AccountLayout from './AccountLayout'

const estimate = [['Paid amount', '₹5,420'], ['Airline cancellation charge', '₹3,000'], ['Non-refundable service fee', '₹300'], ['Estimated refund', '₹2,120']]

export default function CancelPage() {
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/account/cancel/received')
  }
  return (
    <AccountLayout trail title="Cancellation request" subtitle="Review the estimated refund before submitting.">
      <Card title="New Delhi → Mumbai · 05 Dec 2026">
        <form onSubmit={submit} className="space-y-4">
          <p>Booking T2P-FL-261205 · Aarav Sharma</p>
          <Field label="Reason for cancellation" options={['Change of plans', 'Medical reason', 'Booked by mistake', 'Other']} />
          <dl className="max-w-76 leading-[1.375rem] text-muted">
            {estimate.map(([label, value]) => <div key={label} className="flex justify-between"><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className="text-xs text-muted">This is a sample estimate, subject to airline confirmation.</p>
          <label className="flex items-center gap-1.5"><input type="checkbox" required /> I understand that this request may cancel my booking.</label>
          <Button type="submit">Submit Cancellation Request</Button>
          <Button variant="outline" to="/account/bookings/flight">Keep My Booking</Button>
        </form>
      </Card>
    </AccountLayout>
  )
}
