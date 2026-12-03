import type { ReactNode } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { orderAmount, orderDate, orderPath, orderRefund, orderStatus, orderTitle, type Order } from '../../lib/orders'

export default function OrderCard({ order, children }: { order: Order; children?: ReactNode }) {
  const refund = orderRefund(order)
  return (
    <Card lift title={[orderStatus(order), orderTitle(order)].filter(Boolean).join(' · ')}>
      <p className="mb-4 leading-[1.375rem] break-words">
        {[orderDate(order), orderAmount(order)].filter(Boolean).join(' · ')}<br />
        {order.providerReference ? `Reference ${order.providerReference}` : `Order ${order.id}`}
        {refund && <><br />Refund: {refund}</>}
      </p>
      {children ?? <Button variant="outline" to={orderPath(order)}>View Details</Button>}
    </Card>
  )
}
