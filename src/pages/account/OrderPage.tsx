import { useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import { receiptPath } from '../../lib/bills'
import { rupees, type Priced } from '../../lib/live'
import { orderAmount, orderExpired, type Order } from '../../lib/orders'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'
import AccountLayout from './AccountLayout'
import CouponPicker from './CouponPicker'
import PayCard from './PayCard'
import OrderCard from './OrderCard'

interface Charge extends Priced { refundPaise?: number; chargePaise?: number }

export default function OrderPage() {
  const path = `/b2c/orders/${encodeURIComponent(useParams().id ?? '')}`
  const { data: order, error, reload } = useApi<Order>(path, true)
  // Set when the customer comes back from CCAvenue.
  const paymentResult = useSearchParams()[0].get('payment')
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

  const applyOffer = (code: string) => run(async () => {
    await customerClient.call(`${path}/apply-offer`, { method: 'POST', auth: true, body: { code } })
    setNotice(`${code} applied.`)
    reload()
  })
  const removeOffer = () => run(async () => {
    await customerClient.call(`${path}/offer`, { method: 'DELETE', auth: true })
    setNotice('Coupon removed.')
    reload()
  })
  const checkCharge = () => run(async () => setCharge(await customerClient.call<Charge>(`${path}/cancellation`, { auth: true })))
  const cancel = () => run(async () => {
    await customerClient.call(`${path}/cancel`, { method: 'POST', auth: true })
    setCharge(null)
    setNotice('Booking cancelled. The refund stays pending until it is processed.')
    reload()
  })

  const journey = order?.type === 'FLIGHT' || order?.type === 'BUS'
  // Coupons and payment apply only while the order can still be paid.
  const payable = order?.status === 'PENDING_PAYMENT' && !orderExpired(order)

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
          {payable && paymentResult === 'failed' && <p role="alert" className="text-sm font-semibold text-red-600">The payment was not completed. You can try again.</p>}
          {payable && <CouponPicker path={path} applied={order.offerCode} busy={busy} onApply={applyOffer} onRemove={removeOffer} />}
          {payable && <PayCard orderId={order.id} amount={orderAmount(order)} testMode={order.isMock} onPaid={reload} />}
          {!payable && order.offerCode && (
            <Card title="Coupon history">
              <p className="font-bold text-navy">{order.offerCode}</p>
              <p className="text-sm text-muted">Applied to this order{order.discountPaise ? ` · Discount ${inr(order.discountPaise / 100)}` : ''}</p>
            </Card>
          )}
          {orderExpired(order) && <p role="status" className="text-sm font-semibold text-muted">This order has expired because it was not paid in time. Please book again.</p>}
          {journey && order.status === 'CONFIRMED' && (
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
