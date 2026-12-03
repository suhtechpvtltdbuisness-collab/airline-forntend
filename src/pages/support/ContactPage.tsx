import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import { customerClient, errorText } from '../../lib/api'
import SupportLayout from './SupportLayout'

export default function ContactPage() {
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)
  const [sending, setSending] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const body = Object.fromEntries(new FormData(form))
    setSending(true)
    setNotice(null)
    try {
      await customerClient.call('/b2c/contact', { method: 'POST', body })
      form.reset()
      setNotice({ ok: true, text: 'Your message was sent.' })
    } catch (error) {
      setNotice({ ok: false, text: errorText(error) })
    } finally {
      setSending(false)
    }
  }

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
      <Card title="Send us a message">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Subject" name="subject" className="sm:col-span-2" required />
          <Field label="Message" name="message" className="sm:col-span-2" required />
          {notice && <p role="status" className={`sm:col-span-2 text-sm font-semibold ${notice.ok ? 'text-brand' : 'text-red-600'}`}>{notice.text}</p>}
          <Button type="submit" disabled={sending} className="sm:col-span-2">{sending ? 'Sending…' : 'Send Message'}</Button>
        </form>
      </Card>
    </SupportLayout>
  )
}
