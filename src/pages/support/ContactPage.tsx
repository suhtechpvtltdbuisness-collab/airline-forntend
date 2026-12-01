import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import SupportLayout from './SupportLayout'

export default function ContactPage() {
  return (
    <SupportLayout title="Contact Us" subtitle="For booking and payment help, start a support ticket.">
      <Card title="Talk to the right team">
        <p className="leading-[1.375rem]">Booking assistance · Flights and buses<br />Payment assistance · Recharge and bills<br />Cancellation and refund assistance</p>
        <p className="my-4 text-muted">Support is available through your Two2Pay account. Contact details and response SLAs should be confirmed by the business before launch.</p>
        <div className="space-y-4">
          <Button to="/help/ticket/new">Raise a Support Ticket</Button>
          <Button variant="outline" to="/help/faqs">Help Center & FAQs</Button>
        </div>
      </Card>
    </SupportLayout>
  )
}
