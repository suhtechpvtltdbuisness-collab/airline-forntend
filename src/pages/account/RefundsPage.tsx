import { orderRefund } from '../../lib/orders'
import AccountLayout from './AccountLayout'
import OrderList from './OrderList'

export default function RefundsPage() {
  return (
    <AccountLayout trail title="Refund status" subtitle="Track your cancellation and refund in one place.">
      <OrderList filter={(order) => Boolean(orderRefund(order))} empty="You have no refunds." />
    </AccountLayout>
  )
}
