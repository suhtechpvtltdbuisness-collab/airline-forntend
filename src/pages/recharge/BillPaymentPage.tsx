import HostedPayment from '../../components/ui/HostedPayment'
import { inr } from '../../utils/format'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillPaymentPage({ biller }: { biller: ActiveBiller }) {
  const { slug, noun, provider, idShort, account, amount, order, kind } = biller
  return (
    <RechargeLayout title={`Secure ${kind} payment`} subtitle={`Your ${noun} payment continues on hosted CCAvenue.`}>
      <HostedPayment next={`/recharge/${slug}/paid`}>
        <p className="text-xl/7 font-semibold text-navy">{inr(amount)} · {provider}<br />{idShort} {account}<br />Order {order}</p>
        <p className="text-muted">Payment methods and authentication are handled by the payment provider. No sensitive payment details are collected here.</p>
      </HostedPayment>
    </RechargeLayout>
  )
}
