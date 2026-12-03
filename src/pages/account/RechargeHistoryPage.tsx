import AccountLayout from './AccountLayout'
import OrderList from './OrderList'

export default function RechargeHistoryPage() {
  return (
    <AccountLayout title="Recharge History" subtitle="Your recent mobile recharges.">
      <OrderList params={{ type: 'RECHARGE' }} empty="No recharges yet." />
    </AccountLayout>
  )
}
