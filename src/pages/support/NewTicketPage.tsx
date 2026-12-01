import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import SupportLayout from './SupportLayout'

export default function NewTicketPage() {
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate('/help/ticket/open')
  }
  return (
    <SupportLayout title="Raise a support ticket" subtitle="Tell me what happened so the team can help.">
      <Card title="Your request">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Query type" options={['Booking-related query', 'Payment issue', 'Cancellation & refund']} />
          <Field label="Booking / Transaction ID" defaultValue="T2P-FL-261205" required />
          <Field label="Your name" defaultValue="Aarav Sharma" required />
          <Field label="Email" type="email" defaultValue="aarav.sharma@example.com" required />
          <Field label="Subject" defaultValue="Help with my flight booking" className="sm:col-span-2" required />
          <Field label="Describe the issue" defaultValue="I need help understanding the baggage allowance." className="sm:col-span-2" required />
          <p className="text-xs font-medium text-brand sm:col-span-2">Do not include card details, PINs, passwords or banking OTPs.</p>
          <Button type="submit" className="sm:col-span-2">Submit Support Ticket</Button>
        </form>
      </Card>
    </SupportLayout>
  )
}
