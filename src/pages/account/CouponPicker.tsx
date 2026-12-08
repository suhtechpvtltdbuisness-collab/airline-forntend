import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { useApi } from '../../lib/useApi'
import { cn, inr } from '../../utils/format'

interface Coupon { code: string; title: string; discountPaise: number; applicable: boolean; minAmountPaise: number; validTill: string | null }

interface Props {
  path: string
  applied?: string | null
  busy: boolean
  onApply: (code: string) => void
  onRemove: () => void
}

/** The coupons the server offers for this order; the customer picks one instead of typing a code. */
export default function CouponPicker({ path, applied, busy, onApply, onRemove }: Props) {
  const { data, error } = useApi<Coupon[]>(`${path}/offers`, true)

  return (
    <Card title="Apply a coupon">
      <LiveStatus loading={!data && !error} error={error} />
      {data && !data.length && <p className="text-muted">No coupons are available for this booking.</p>}
      <ul className="space-y-3">
        {data?.map((coupon) => {
          const active = applied === coupon.code
          return (
            <li key={coupon.code} className={cn('flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed px-4 py-3', active ? 'border-brand bg-brand/5' : 'border-line', !coupon.applicable && 'opacity-60')}>
              <div className="min-w-0">
                <p className="font-bold text-navy">{coupon.code}</p>
                <p className="text-sm">{coupon.title}</p>
                <p className={cn('text-xs font-semibold', coupon.applicable ? 'text-brand' : 'text-muted')}>
                  {coupon.applicable ? `You save ${inr(coupon.discountPaise / 100)}` : `Valid on bookings of ${inr(coupon.minAmountPaise / 100)} or more`}
                  {coupon.validTill && ` · Till ${new Date(coupon.validTill).toLocaleDateString('en-IN', { dateStyle: 'medium' })}`}
                </p>
              </div>
              <button
                type="button"
                disabled={busy || !coupon.applicable}
                onClick={() => (active ? onRemove() : onApply(coupon.code))}
                className={cn('h-10 rounded-lg px-5 text-sm font-semibold disabled:opacity-45', active ? 'border border-line bg-white text-navy' : 'bg-brand text-white')}
              >
                {active ? 'Remove' : 'Apply'}
              </button>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
