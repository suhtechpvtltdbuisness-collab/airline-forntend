import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { topics } from '../../data/support'
import { formValues } from '../../utils/form'
import SupportLayout from './SupportLayout'

export default function HelpPage() {
  const navigate = useNavigate()
  const search = (event: FormEvent<HTMLFormElement>) =>
    navigate(`/help/faqs?q=${encodeURIComponent(formValues<{ q: string }>(event).q)}`)

  return (
    <SupportLayout title="How can I help you?" subtitle="Support for every booking, recharge and payment.">
      <Card title="Find an answer">
        <form onSubmit={search} className="space-y-4">
          <Field label="Search the Help Center" name="q" placeholder="Search bookings, payments or refunds" />
          <Button type="submit">Search Help</Button>
        </form>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {topics.map((topic) => (
          <Card lift key={topic} title={topic}>
            <p className="mb-4 text-muted">Get step-by-step guidance and help with your request.</p>
            <Button variant="outline" to="/help/faqs">Explore {topic}</Button>
          </Card>
        ))}
      </div>
      <Card title="Need help from our team?">
        <p className="mb-4 text-muted">Raise a ticket with your booking or transaction ID. You can track every update in your account.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Button to="/help/ticket/new">Raise a Support Ticket</Button>
          <Button variant="outline" to="/help/ticket">Track Ticket</Button>
        </div>
      </Card>
    </SupportLayout>
  )
}
