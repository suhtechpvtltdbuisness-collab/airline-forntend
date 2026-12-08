import { useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import PaymentMethods from '../../components/ui/PaymentMethods'
import { customerClient, errorText } from '../../lib/api'
import { receiptPath } from '../../lib/bills'
import { rupees, type Priced } from '../../lib/live'
import { orderAmount, type Order } from '../../lib/orders'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'
import AccountLayout from './AccountLayout'
import OrderCard from './OrderCard'

interface Charge extends Priced { refundPaise?: number; chargePaise?: number }

export default function OrderPage() {
  const path = `/b2c/orders/${encodeURIComponent(useParams().id ?? '')}`
  const { data: order, error, reload } = useApi<Order>(path, true)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const [notice, setNotice] = useState('')
  const [charge, setCharge] = useState<Charge | null>(null)

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setFailure('')
    setNotice('')
    try { await action() } catch (problem) { setFailure(errorText(problem)) } finally { setBusy(false) }
  }

  const applyOffer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const code = String(new FormData(event.currentTarget).get('code')).trim().toUpperCase()
    run(async () => {
      await customerClient.call(`${path}/apply-offer`, { method: 'POST', auth: true, body: { code } })
      setNotice(`${code} applied.`)
      reload()
    })
  }
  const checkCharge = () => run(async () => setCharge(await customerClient.call<Charge>(`${path}/cancellation`, { auth: true })))
  const cancel = () => run(async () => {
    await customerClient.call(`${path}/cancel`, { method: 'POST', auth: true })
    setCharge(null)
    setNotice('Booking cancelled. The refund stays pending until it is processed.')
    reload()
  })

  const journey = order?.type === 'FLIGHT' || order?.type === 'BUS'

  return (
    <AccountLayout trail title="Order details" subtitle="Your ticket or receipt.">
      {!order && <LiveStatus loading={!error} error={error} />}
      {order && (
        <>
          <OrderCard order={order}>
            {order.type === 'BILL' && order.status !== 'PENDING_PAYMENT'
              ? <Button variant="outline" to={receiptPath(order.id)}>View Bill Receipt</Button>
              : <Button variant="outline" onClick={() => window.print()}>Download Ticket / Receipt</Button>}
          </OrderCard>
          {order.status === 'PENDING_PAYMENT' && (
            <Card title="Apply a coupon">
              {order.offerCode ? (
                <p className="text-sm font-semibold text-brand">{order.offerCode} is applied to this order.</p>
              ) : (
                <form onSubmit={applyOffer} className="space-y-4">
                  <Field label="Offer code" name="code" required />
                  <Button type="submit" disabled={busy}>Apply Coupon</Button>
                </form>
              )}
            </Card>
          )}
          {order.status === 'PENDING_PAYMENT' && <PaymentMethods amount={orderAmount(order)} />}
          {journey && order.status !== 'CANCELLED' && (
            <Card title="Cancellation">
              {charge ? (
                <div className="space-y-4">
                  {charge.chargePaise !== undefined && <p>Cancellation charge: {inr(charge.chargePaise / 100)}</p>}
                  {charge.refundPaise !== undefined && <p>Refund: {inr(charge.refundPaise / 100)}</p>}
                  {charge.chargePaise === undefined && charge.refundPaise === undefined && rupees(charge) !== undefined && <p>Amount: {inr(rupees(charge)!)}</p>}
                  <Button disabled={busy} onClick={cancel}>Confirm Cancellation</Button>
                  <Button variant="outline" onClick={() => setCharge(null)}>Keep My Booking</Button>
                </div>
              ) : (
                <Button variant="outline" disabled={busy} onClick={checkCharge}>Check Cancellation Charge</Button>
              )}
            </Card>
          )}
          <LiveStatus error={failure} />
          {notice && <p role="status" className="text-sm font-semibold text-brand">{notice}</p>}
        </>
      )}
      <Button variant="outline" to="/account/bookings">Back to Bookings</Button>
    </AccountLayout>
  )
}
