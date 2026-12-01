import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillPage({ biller }: { biller: ActiveBiller }) {
  const { slug, name, noun, provider, idLabel, account, amount, billNo, kind, recharge } = biller
  const label = recharge ? 'Recharge' : 'Bill'
  const idName = slug === 'electricity' ? 'Consumer ID' : idLabel

  return (
    <RechargeLayout title={`Your ${noun} ${kind}`} subtitle={`${provider} · ${idName} ${account}`}>
      <Card title={`${label} details`}>
        <p className="leading-[1.375rem]">
          Customer: Aarav Sharma<br />{label} number: {billNo}<br />{recharge ? 'Recharge' : 'Billing'} period: November 2026<br />
          {recharge ? 'Recharge validity follows provider terms' : 'Due date: 10 December 2026'}
        </p>
        <p className="my-4 text-[1.75rem]/9 font-bold text-navy">{label} amount&nbsp; {inr(amount)}</p>
        <p className="mb-4 leading-[1.375rem] text-muted">Convenience fee ₹0 · Discount ₹0<br />Total payable {inr(amount)}</p>
        <Button to={`/recharge/${slug}/review`}>Review {name.replace(' Bill', '')} Payment</Button>
      </Card>
    </RechargeLayout>
  )
}
