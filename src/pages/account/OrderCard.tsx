import type { ReactNode } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { cabinFromCode } from '../../lib/cabin'
import { orderAmount, orderDate, orderDiscount, orderPath, orderRefund, orderStatus, orderTitle, type Order } from '../../lib/orders'

export default function OrderCard({ order, children }: { order: Order; children?: ReactNode }) {
  const refund = orderRefund(order)
  const saving = orderDiscount(order)
  return (
    <Card lift title={[orderStatus(order), orderTitle(order)].filter(Boolean).join(' · ')}>
      <p className="mb-4 leading-[1.375rem] break-words">
        {[orderDate(order), cabinFromCode(order.cabinClass), saving ? '' : orderAmount(order)].filter(Boolean).join(' · ')}<br />
        {order.providerReference ? `Reference ${order.providerReference}` : `Order ${order.id}`}
        {refund && <><br />Refund: {refund}</>}
      </p>
      {saving && (
        <dl className="mb-4 max-w-72 leading-[1.375rem]">
          <div className="flex justify-between gap-4 text-muted"><dt>Fare</dt><dd className="line-through">{saving.fare}</dd></div>
          <div className="flex justify-between gap-4 text-brand"><dt>Discount{saving.code && ` (${saving.code})`}</dt><dd>−{saving.discount}</dd></div>
          <div className="flex justify-between gap-4 font-semibold text-navy"><dt>Total payable</dt><dd>{orderAmount(order)}</dd></div>
        </dl>
      )}
      {children ?? <Button variant="outline" to={orderPath(order)}>View Details</Button>}
    </Card>
  )
}
