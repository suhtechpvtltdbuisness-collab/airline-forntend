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
  payablePaise?: number
  discountPaise?: number
  offerCode?: string | null
  title?: string
  cabinClass?: string
  createdAt?: string
  expiresAt?: string
  /** True when the order was made with a test supplier. */
  isMock?: boolean
  details?: { category?: string }
}

const words = (value = '') => value.replaceAll('_', ' ').toLowerCase().replace(/^./, (c) => c.toUpperCase())
const names: Record<string, string> = { FLIGHT: 'Flight booking', BUS: 'Bus booking', RECHARGE: 'Mobile recharge', BILL: 'Bill payment' }

export const orderTitle = (order: Order) =>
  order.title ?? (order.details?.category === 'mobile-prepaid' ? names.RECHARGE : names[order.type ?? '']) ?? 'Order'
/** An unpaid order whose payment time has run out. The server keeps its status as PENDING_PAYMENT. */
export const orderExpired = (order: Order) =>
  order.status === 'PENDING_PAYMENT' && Boolean(order.expiresAt) && new Date(order.expiresAt!) <= new Date()
export const orderStatus = (order: Order) => (orderExpired(order) ? 'Expired' : words(order.status))
export const orderRefund = (order: Order) => (order.refundStatus && order.refundStatus !== 'NONE' ? words(order.refundStatus) : '')
export const orderAmount = (order: Order) => {
  const paise = order.payablePaise ?? order.totalPaise
  const amount = paise !== undefined ? paise / 100 : rupees(order)
  return amount === undefined ? '' : inr(amount)
}
/** Fare before and after the coupon; null when nothing was discounted. `amountPaise` is the pre-discount fare. */
export const orderDiscount = ({ amountPaise, discountPaise, offerCode }: Order) =>
  amountPaise !== undefined && discountPaise
    ? { fare: inr(amountPaise / 100), discount: inr(discountPaise / 100), code: offerCode }
    : null
export const orderDate = (order: Order) => (order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '')
export const orderPath = (order: Order) => `/account/orders/${encodeURIComponent(order.id)}`
