import { CircleCheck, Download, Printer } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import { dateTime, money, type BillOrder } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BillLayout from './BillLayout'
import BillerLogo, { billerLogoSrc } from './BillerLogo'
import BrandMark, { playAssured } from './BrandMark'
import Rows from './Rows'
import { downloadReceipt } from './receiptPdf'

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
  // Straight after paying, the confirmation screen comes first; the receipt is one click away.
  const [confirmation, setConfirmation] = useState(justPaid)
  // Brand rule: the sonic identity plays as B Assured appears. The confirmation is held back until the
  // sound starts; if the browser blocks it (no click since the gateway), a click shows both together.
  const [sound, setSound] = useState<'trying' | 'played' | 'blocked'>(justPaid ? 'trying' : 'played')
  useEffect(() => {
    if (!success || !justPaid) return
    playAssured().then((played) => setSound(played ? 'played' : 'blocked'))
    // Once only: a reload of the receipt stays silent.
    navigate(location.pathname, { replace: true, state: null })
  }, [success, justPaid, navigate, location.pathname])
  const reveal = () => { setSound('played'); playAssured() }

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

  // Brand rule: on success the biller logo is top left and B Assured top right, both on white.
  const brandHeader = (label: string, children: ReactNode) => (
    <Card className="print-receipt p-5!">
      <div className="mb-3 flex items-start justify-between gap-4 bg-white">
        <div className="min-w-0 space-y-3">
          <BillerLogo id={d?.billerId ?? ''} name={d?.biller ?? ''} />
          <h2 className="text-xl/7 font-semibold text-navy">{label}</h2>
        </div>
        <BrandMark name="b-assured" />
      </div>
      {children}
    </Card>
  )

  if (order && d && success && confirmation && sound !== 'played') {
    return (
      <BillLayout title="Payment successful" subtitle="Your bill payment is complete." mark="none">
        <Card>
          <div className="flex flex-col items-center gap-4 py-8 text-center" role="status">
            <CircleCheck aria-hidden className="size-16 text-brand" strokeWidth={1.5} />
            <p className="text-lg font-semibold text-navy">Your payment has been received.</p>
            {sound === 'blocked' && <Button onClick={reveal}>View Payment Confirmation</Button>}
          </div>
        </Card>
      </BillLayout>
    )
  }

  if (order && d && success && confirmation) {
    return (
      <BillLayout title="Payment successful" subtitle="Your bill payment is complete." mark="none">
        {brandHeader('Bharat Connect – Payment Confirmation', (
          <>
            <div className="mb-4 flex flex-col items-center gap-2 text-center" role="status">
              <CircleCheck aria-hidden className="size-14 text-brand" strokeWidth={1.5} />
              <p className="rounded-full bg-brand px-5 py-1.5 text-base font-bold tracking-wide text-white">PAYMENT SUCCESSFUL</p>
            </div>
            <Rows rows={[
              ['B-Connect Transaction ID', order.providerReference],
              ['Biller name', d.biller],
              ['Customer number', d.consumerNumber],
              ['Total amount', money(order.payablePaise)],
              ['Transaction date and time', d.txnAt ? dateTime(d.txnAt) : ''],
            ]} />
            {order.isMock && <p className="mb-4 text-xs font-medium text-brand">Test transaction: no bill was paid and no money was charged.</p>}
            <Button onClick={() => setConfirmation(false)}>View Receipt</Button>
          </>
        ))}
      </BillLayout>
    )
  }

  const receiptRows: [string, ReactNode][] = order && d ? [
            ['B-Connect Transaction ID', order.providerReference],
            ['Biller ID', d.billerId],
            ['Biller name', d.biller],
            ['Customer name', d.customerName],
            ['Customer number', d.consumerNumber],
            ['Registered mobile number', d.mobile],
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
  ] : []

  const download = async () => {
    if (!order || !d) return
    setBusy(true)
    setFailure('')
    try {
      await downloadReceipt({
        file: `TwoPay-Receipt-${order.providerReference || order.id}`,
        biller: d.biller,
        billerLogo: billerLogoSrc(d.billerId),
        title: 'Bharat Connect – Payment Receipt',
        note: 'Thank you. We have received your payment. Please quote your B-Connect Transaction ID for any queries about this payment.',
        rows: receiptRows.map(([label, value]) => [label, typeof value === 'string' || typeof value === 'number' ? String(value) : '']),
        footer: `Two2Pay · Downloaded on ${dateTime(new Date().toISOString())}${order.isMock ? ' · Test transaction: no bill was paid and no money was charged.' : ''}`,
      })
    } catch (problem) { setFailure(errorText(problem)) } finally { setBusy(false) }
  }

  const actions = order && d && (
    <>
          {d.failureReason && <p className="mb-4 font-semibold text-red-600">{d.failureReason}. The refund is pending.</p>}
          {order.isMock && <p className="mb-4 text-xs font-medium text-brand">Test transaction: no bill was paid and no money was charged.</p>}
          <LiveStatus error={failure} />
          <div className="space-y-3 print:hidden">
            {success && (
              <div className="grid gap-3 sm:grid-cols-2">
                <Button onClick={() => window.print()}><Printer aria-hidden className="size-4" /> Print Receipt</Button>
                <Button disabled={busy} onClick={download}><Download aria-hidden className="size-4" /> Download PDF</Button>
              </div>
            )}
            {order.status === 'PENDING_PAYMENT' && <Button to={`/account/orders/${order.id}`}>Complete Payment</Button>}
            {order.status === 'PROCESSING' && <Button disabled={busy} onClick={check}>Check Status</Button>}
            {success && <Button variant="outline" to="/recharge">Make Another Payment</Button>}
            {order.providerReference && <Button variant="outline" to={`/recharge/bills/complaints?txn=${order.providerReference}`}>Raise a Complaint</Button>}
          </div>
    </>
  )

  return (
    <BillLayout screen="Payment Receipt" title={heading} subtitle="Your bill payment receipt." mark={success ? 'none' : 'bharat-connect'}>
      {!order && <LiveStatus loading={!error} error={error} />}
      {order && d && success && brandHeader('Bharat Connect – Payment Receipt', (
        <>
          <p className="mb-4 text-sm text-muted"><strong className="text-navy">Thank you.</strong> We have received your payment. Please quote your B-Connect Transaction ID for any queries about this payment.</p>
          <Rows rows={receiptRows} compact />
          {actions}
        </>
      ))}
      {order && d && !success && <Card title="Payment receipt"><div className="mb-4"><BillerLogo id={d.billerId} name={d.biller} /></div><Rows rows={receiptRows} />{actions}</Card>}
    </BillLayout>
  )
}
