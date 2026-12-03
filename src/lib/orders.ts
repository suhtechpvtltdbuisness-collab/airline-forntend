import { rupees, type Priced } from './live'
import { inr } from '../utils/format'

// Confirmed by the collection: id, providerReference, status, refundStatus and type values.
// Amount, title and date field names are assumptions, so each is optional.
export interface Order extends Priced {
  id: string
  type?: string
  status?: string
  refundStatus?: string | null
  providerReference?: string | null
  totalPaise?: number
  title?: string
  createdAt?: string
}

const words = (value = '') => value.replaceAll('_', ' ').toLowerCase().replace(/^./, (c) => c.toUpperCase())
const names: Record<string, string> = { FLIGHT: 'Flight booking', BUS: 'Bus booking', RECHARGE: 'Mobile recharge', BILL: 'Bill payment' }

export const orderTitle = (order: Order) => order.title ?? names[order.type ?? ''] ?? 'Order'
export const orderStatus = (order: Order) => words(order.status)
export const orderRefund = (order: Order) => (order.refundStatus && order.refundStatus !== 'NONE' ? words(order.refundStatus) : '')
export const orderAmount = (order: Order) => {
  const amount = order.totalPaise !== undefined ? order.totalPaise / 100 : rupees(order)
  return amount === undefined ? '' : inr(amount)
}
export const orderDate = (order: Order) => (order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '')
export const orderPath = (order: Order) => `/account/orders/${encodeURIComponent(order.id)}`
