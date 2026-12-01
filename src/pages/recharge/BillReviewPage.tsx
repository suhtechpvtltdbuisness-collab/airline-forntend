import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillReviewPage({ biller }: { biller: ActiveBiller }) {
  const { slug, noun, provider, idShort, account, amount, billNo, kind, recharge } = biller
  const [agreed, setAgreed] = useState(true)
  const navigate = useNavigate()

  return (
    <RechargeLayout title={`Review your ${noun} payment`} subtitle="Confirm the account and amount before continuing.">
      <Card title="Payment review">
        <p className="leading-[1.375rem]">
          {provider} · {idShort} {account}<br />Aarav Sharma<br />{recharge ? 'Recharge' : 'Bill'} {billNo}<br />Due 10 December 2026
        </p>
        <p className="my-4 text-[1.75rem]/9 font-bold text-navy">Total payable&nbsp; {inr(amount)}</p>
        <label className="mb-4 flex items-center gap-1 text-xs text-muted">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          I confirm the consumer account and {kind} amount.
        </label>
        <Button disabled={!agreed} onClick={() => navigate(`/recharge/${slug}/payment`)}>Pay {inr(amount)}</Button>
      </Card>
    </RechargeLayout>
  )
}
