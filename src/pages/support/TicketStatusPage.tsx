import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import SupportLayout from './SupportLayout'

export default function TicketStatusPage() {
  const [sent, setSent] = useState(false)
  const reply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    event.currentTarget.reset()
    setSent(true)
  }

  return (
    <SupportLayout title={sent ? 'Your reply was sent' : 'Ticket status'} crumb="Ticket Status" subtitle="A clear view of your support request and updates.">
      <Card title="T2P-SUP-261130 · Open">
        <p className="text-xl/7 font-semibold text-navy">Help with my flight booking<br />Booking T2P-FL-261205</p>
        <p className="my-4 leading-[1.375rem] text-muted">✓ Request received · 30 Nov 2026, 18:00 IST<br />◷ Support review · In progress<br />○ Resolution · Awaiting response</p>
        <p className="mb-4">Your message: I need help understanding the baggage allowance.</p>
        <form onSubmit={reply} className="space-y-4">
          <Field label="Add a reply" placeholder="Type your message" required />
          <Button type="submit">Send Reply</Button>
          <Button variant="outline" to="/help">Back to Help Center</Button>
        </form>
      </Card>
    </SupportLayout>
  )
}
