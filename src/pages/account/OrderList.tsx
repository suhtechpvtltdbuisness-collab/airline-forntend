import LiveStatus from '../../components/ui/LiveStatus'
import { query } from '../../lib/api'
import type { Order } from '../../lib/orders'
import { useApi } from '../../lib/useApi'
import OrderCard from './OrderCard'

interface Props {
  params?: Record<string, string>
  filter?: (order: Order) => boolean
  empty: string
}

export default function OrderList({ params = {}, filter, empty }: Props) {
  const { data, error } = useApi<Order[]>(`/b2c/orders${query({ limit: 50, ...params })}`, true)
  if (!data) return <LiveStatus loading={!error} error={error} />
  const orders = filter ? data.filter(filter) : data
  if (!orders.length) return <p className="text-muted">{empty}</p>
  return <>{orders.map((order) => <OrderCard key={order.id} order={order} />)}</>
}
