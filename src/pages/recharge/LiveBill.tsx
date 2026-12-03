import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { rupees, type Priced } from '../../lib/live'
import { inr } from '../../utils/format'

interface Quote extends Priced { quoteId: string; customerName?: string; dueDate?: string }
export interface LiveBiller { id: string; name?: string }

/** Fetches a bill from the server and turns it into an order. */
export default function LiveBill({ billers, idLabel }: { billers: LiveBiller[]; idLabel: string }) {
  const { status } = useAuth()
  const [quote, setQuote] = useState<Quote | null>(null)
  const [order, setOrder] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try { await action() } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }

  const fetchBill = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const body = Object.fromEntries(new FormData(event.currentTarget))
    setQuote(null)
    setOrder('')
    run(async () => setQuote(await customerClient.call<Quote>('/b2c/bills/fetch', { method: 'POST', auth: true, body })))
  }

  const pay = () => run(async () => {
    const created = await customerClient.call<{ id: string }>('/b2c/bills/orders', { method: 'POST', auth: true, body: { quoteId: quote!.quoteId } })
    setOrder(created.id)
  })

  return (
    <Card title="Consumer details">
      <form onSubmit={fetchBill} className="space-y-4">
        <label className="block rounded-xl border border-line bg-soft px-4 py-3">
          <span className="block text-xs text-muted">Provider</span>
          <select name="billerId" className="mt-1 w-full bg-transparent text-sm font-semibold">
            {billers.map(({ id, name = id }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <Field label={idLabel} name="consumerNumber" required />
        <LiveStatus error={error} />
        {status === 'authed' ? <Button type="submit" disabled={busy}>Fetch Bill</Button> : <Button to="/login">Sign in to fetch your bill</Button>}
      </form>
      {quote && (
        <div className="mt-4 space-y-3">
          <p className="font-semibold text-navy">{quote.customerName} {quote.dueDate && `· Due ${quote.dueDate}`}</p>
          {rupees(quote) !== undefined && <p className="text-[1.75rem]/9 font-bold text-navy">{inr(rupees(quote)!)}</p>}
          {order ? <p role="status" className="text-sm font-semibold text-brand">Order {order} created, awaiting payment.</p> : <Button disabled={busy} onClick={pay}>Create Payment Order</Button>}
        </div>
      )}
    </Card>
  )
}
