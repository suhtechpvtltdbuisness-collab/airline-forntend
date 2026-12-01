import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import SupportLayout from './SupportLayout'

export default function TicketOpenPage() {
  return (
    <SupportLayout title="Your ticket is open" subtitle="The support team has received your request.">
      <Card title="Ticket T2P-SUP-261130">
        <p className="text-xl/7 font-semibold text-navy">Status: Open<br />Category: Booking-related query<br />Booking: T2P-FL-261205<br />Submitted: 30 Nov 2026 · 18:00 IST</p>
        <p className="my-4 text-muted">We’ll send updates to aarav.sharma@example.com. Your ticket is saved in Help & Support.</p>
        <div className="space-y-4">
          <Button to="/help/ticket">View Ticket Status</Button>
          <Button variant="outline" to="/help">Back to Help Center</Button>
        </div>
      </Card>
    </SupportLayout>
  )
}
