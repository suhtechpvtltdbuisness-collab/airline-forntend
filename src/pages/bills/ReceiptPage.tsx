import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import { dateTime, money, type BillOrder } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BillLayout from './BillLayout'
import { playAssured } from './BrandMark'
import Rows from './Rows'

const headings: Record<string, [string, string]> = {
  CONFIRMED: ['Payment successful', 'SUCCESS'],
  PROCESSING: ['Payment pending', 'PENDING'],
  FAILED: ['Payment failed', 'FAILURE'],
  PENDING_PAYMENT: ['Awaiting payment', 'NOT PAID'],
}

export default function ReceiptPage() {
  const { id = '' } = useParams()
  const { data: order, error, reload } = useApi<BillOrder>(`/b2c/orders/${encodeURIComponent(id)}`, true)
  const location = useLocation()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')

  // Either a test payment just now, or the return from CCAvenue.
  const justPaid = Boolean((location.state as { justPaid?: boolean } | null)?.justPaid) || location.search === '?payment=success'
  const success = order?.status === 'CONFIRMED'
  useEffect(() => {
    if (!success || !justPaid) return
    playAssured()
    // Once only: a reload of the receipt stays silent.
    navigate(location.pathname, { replace: true, state: null })
  }, [success, justPaid, navigate, location.pathname])

  const check = async () => {
    setBusy(true)
    setFailure('')
    try {
      await customerClient.call(`/b2c/bills/orders/${encodeURIComponent(id)}/status`, { auth: true })
      reload()
    } catch (problem) { setFailure(errorText(problem)) } finally { setBusy(false) }
  }

  const [heading, state] = headings[order?.status ?? ''] ?? ['Bill payment', order?.status ?? '']
  const d = order?.details

  return (
    <BillLayout title={heading} subtitle="Your bill payment receipt." mark={success ? 'b-assured' : 'bharat-connect'}>
      {!order && <LiveStatus loading={!error} error={error} />}
      {order && d && (
        <Card title="Payment receipt">
          <Rows rows={[
            ['B-Connect Transaction ID', order.providerReference],
            ['Biller ID', d.billerId],
            ['Biller name', d.biller],
            ['Customer name', d.customerName],
            ['Customer number', d.consumerNumber],
            ['Customer mobile', d.mobile],
            ['Bill date', d.billDate],
            ['Bill period', d.billPeriod],
            ['Bill number', d.billNumber],
            ['Due date', d.dueDate],
            ['Bill amount', money(d.payAmountPaise)],
            ['Customer convenience fee', money(d.convenienceFeePaise)],
            ...(order.discountPaise ? [['Discount', `−${money(order.discountPaise)}`] as [string, string]] : []),
            ['Total amount', money(order.payablePaise)],
            ['Transaction date and time', d.txnAt ? dateTime(d.txnAt) : ''],
            ['Initiating channel', d.channel === 'INT' ? 'Internet' : d.channel],
            ['Payment mode', d.paymentMode],
            ['Transaction status', state],
            ['Approval number', d.approvalRefNumber],
          ]} />
          {d.failureReason && <p className="mb-4 font-semibold text-red-600">{d.failureReason}. The refund is pending.</p>}
          {order.isMock && <p className="mb-4 text-xs font-medium text-brand">Test transaction: no bill was paid and no money was charged.</p>}
          <LiveStatus error={failure} />
          <div className="space-y-3">
            {order.status === 'PENDING_PAYMENT' && <Button to={`/account/orders/${order.id}`}>Complete Payment</Button>}
            {order.status === 'PROCESSING' && <Button disabled={busy} onClick={check}>Check Status</Button>}
            {success && <Button onClick={() => window.print()}>Download Receipt</Button>}
            {order.providerReference && <Button variant="outline" to={`/recharge/bills/complaints?txn=${order.providerReference}`}>Raise a Complaint</Button>}
          </div>
        </Card>
      )}
    </BillLayout>
  )
}
