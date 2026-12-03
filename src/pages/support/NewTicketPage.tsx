import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { customerClient, errorText } from '../../lib/api'
import { formValues } from '../../utils/form'
import SupportLayout from './SupportLayout'

export default function NewTicketPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    const values = formValues<{ type: string; reference: string; subject: string; message: string }>(event)
    setSending(true)
    setError('')
    // The API takes a subject and a message only, so the category and reference travel inside the message.
    const details = [`Query type: ${values.type}`, values.reference && `Booking / Transaction ID: ${values.reference}`].filter(Boolean).join('\n')
    try {
      const ticket = await customerClient.call<{ id: string }>('/b2c/support/tickets', { method: 'POST', auth: true, body: { subject: values.subject, message: `${values.message}\n\n${details}` } })
      navigate(`/help/ticket/open?id=${encodeURIComponent(ticket.id)}`)
    } catch (failure) {
      setError(errorText(failure))
      setSending(false)
    }
  }

  return (
    <SupportLayout title="Raise a support ticket" subtitle="Tell me what happened so the team can help.">
      <Card title="Your request">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Query type" name="type" options={['Booking-related query', 'Payment issue', 'Cancellation & refund']} />
          <Field label="Booking / Transaction ID" name="reference" placeholder="Optional" />
          <Field label="Subject" name="subject" className="sm:col-span-2" required />
          <Field label="Describe the issue" name="message" className="sm:col-span-2" required />
          <p className="text-xs font-medium text-brand sm:col-span-2">Do not include card details, PINs, passwords or banking OTPs.</p>
          {error && <p role="alert" className="text-sm font-semibold text-red-600 sm:col-span-2">{error}</p>}
          <Button type="submit" disabled={sending} className="sm:col-span-2">{sending ? 'Submitting…' : 'Submit Support Ticket'}</Button>
        </form>
      </Card>
    </SupportLayout>
  )
}
