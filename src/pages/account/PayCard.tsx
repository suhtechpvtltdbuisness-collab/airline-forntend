import { Lock } from 'lucide-react'
import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import { payWithGateway } from '../../lib/pay'

/** Pays an unpaid order through CCAvenue. The payment method is chosen on CCAvenue's page. */
export default function PayCard({ orderId, amount, testMode, onPaid }: { orderId: string; amount: string; testMode?: boolean; onPaid: () => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [noGateway, setNoGateway] = useState(false)

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try { await action() } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }
  const pay = () => run(async () => setNoGateway(!(await payWithGateway(orderId))))
  const testPay = () => run(async () => {
    await customerClient.call(`/b2c/orders/${encodeURIComponent(orderId)}/test-confirm`, { method: 'POST', auth: true })
    onPaid()
  })

  return (
    <Card title="Payment">
      <button type="button" disabled={busy} onClick={pay} className="flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-sun px-4 text-base font-bold text-ink disabled:opacity-45">
        <Lock aria-hidden className="size-5" />
        Pay {amount}
      </button>
      <p className="mt-3 text-sm text-muted">UPI, cards and wallets, secured by CCAvenue.</p>
      <LiveStatus error={error} />
      {noGateway && (
        <div className="mt-3 space-y-3">
          <p role="status" className="text-sm font-semibold text-muted">CCAvenue is not set up on the server yet. No money has been charged.</p>
          {/* The server accepts this only for test orders on a test or demo setup. */}
          {testMode && <Button variant="outline" disabled={busy} onClick={testPay}>Complete as test payment</Button>}
        </div>
      )}
    </Card>
  )
}
