import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useApi } from '../../lib/useApi'
import SupportLayout from './SupportLayout'
import { submittedOn, type Ticket } from './ticket'

export default function TicketOpenPage() {
  const id = useSearchParams()[0].get('id') ?? ''
  const { data: ticket, error } = useApi<Ticket>(`/b2c/support/tickets/${encodeURIComponent(id)}`, true)

  return (
    <SupportLayout title="Your ticket is open" subtitle="The support team has received your request.">
      <Card title={ticket?.subject ?? 'Support ticket'}>
        {!ticket && <p className="text-muted">{error || 'Loading your ticket…'}</p>}
        {ticket && <p className="text-xl/7 font-semibold break-words text-navy">Ticket {ticket.id}<br />Status: {ticket.status}<br />{submittedOn(ticket)}</p>}
        <div className="mt-4 space-y-4">
          <Button to={`/help/ticket?id=${encodeURIComponent(id)}`}>View Ticket Status</Button>
          <Button variant="outline" to="/help">Back to Help Center</Button>
        </div>
      </Card>
    </SupportLayout>
  )
}
