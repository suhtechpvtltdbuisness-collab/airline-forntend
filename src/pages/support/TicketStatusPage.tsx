import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useApi } from '../../lib/useApi'
import SupportLayout from './SupportLayout'
import { submittedOn, type Ticket } from './ticket'

function TicketCard({ ticket, link }: { ticket: Ticket; link?: boolean }) {
  return (
    <Card title={[ticket.subject ?? 'Support ticket', ticket.status].filter(Boolean).join(' · ')}>
      <p className="mb-4 text-xs break-words text-muted">{ticket.id} {submittedOn(ticket)}</p>
      <p className="mb-4 break-words whitespace-pre-line">{ticket.message}</p>
      {link && <Button variant="outline" to={`/help/ticket?id=${encodeURIComponent(ticket.id)}`}>View Ticket</Button>}
    </Card>
  )
}

function TicketDetail({ id }: { id: string }) {
  const { data, error } = useApi<Ticket>(`/b2c/support/tickets/${encodeURIComponent(id)}`, true)
  if (!data) return <p className="text-muted">{error || 'Loading ticket…'}</p>
  return <TicketCard ticket={data} />
}

function TicketList() {
  const { data, error } = useApi<Ticket[]>('/b2c/support/tickets', true)
  if (!data) return <p className="text-muted">{error || 'Loading tickets…'}</p>
  if (!data.length) return <p className="text-muted">You have not raised any tickets yet.</p>
  return <>{data.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} link />)}</>
}

export default function TicketStatusPage() {
  const id = useSearchParams()[0].get('id')
  return (
    <SupportLayout title="Ticket status" subtitle="A clear view of your support requests and updates.">
      {id ? <TicketDetail id={id} /> : <TicketList />}
      <Button to="/help/ticket/new">Raise a Support Ticket</Button>
      <Button variant="outline" to="/help">Back to Help Center</Button>
    </SupportLayout>
  )
}
