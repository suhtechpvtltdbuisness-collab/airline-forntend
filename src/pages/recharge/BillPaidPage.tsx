import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillPaidPage({ biller }: { biller: ActiveBiller }) {
  const { name, provider, idShort, account, amount, order, kind } = biller
  return (
    <RechargeLayout title={`${name.replace(' Bill', '')} ${kind} paid`} subtitle="Your payment was successfully submitted to the provider.">
      <Card title="✓ Payment successful">
        <p className="text-xl/7 font-semibold text-brand">
          {inr(amount)} · {provider}<br />{idShort} {account}<br />Transaction {order}<br />30 Nov 2026 · 17:40 IST
        </p>
        <p className="my-4 text-muted">Sample receipt. Provider posting times may vary.</p>
        <div className="space-y-4">
          <Button onClick={() => window.print()}>Download Receipt</Button>
          <Button variant="outline" to="/account/payments">View Payment History</Button>
        </div>
      </Card>
    </RechargeLayout>
  )
}
