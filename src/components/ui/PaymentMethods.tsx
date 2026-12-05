import { ArrowRight, CalendarDays, CircleCheck, CreditCard, Landmark, Lock, Wallet } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../../utils/format'
import Card from './Card'

const methods = [
  { label: 'UPI / Cards', icon: CreditCard },
  { label: 'Wallets', icon: Wallet },
  { label: 'Net Banking', icon: Landmark },
  { label: 'Pay Later', icon: CalendarDays },
]

/** Method picker and pay button. No gateway is connected, so paying only says so. */
export default function PaymentMethods({ amount }: { amount: string }) {
  const [method, setMethod] = useState(methods[0].label)
  const [notice, setNotice] = useState(false)

  return (
    <Card title="Payment Methods">
      <div role="radiogroup" aria-label="Payment method" className="flex flex-wrap gap-3">
        {methods.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={method === label}
            onClick={() => setMethod(label)}
            className={cn('flex h-12 items-center gap-2.5 rounded-full border px-5 text-sm font-semibold', method === label ? 'border-[#1f45c4] bg-[#f4f7ff] text-[#1f45c4]' : 'border-line bg-white text-navy')}
          >
            <Icon aria-hidden className="size-5" />
            {label}
            {method === label && <CircleCheck aria-hidden className="size-5 fill-[#1f45c4] text-white" />}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setNotice(true)} className="mt-4 flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-sun px-4 text-base font-bold text-ink">
        <Lock aria-hidden className="size-5" />
        Pay {amount}
        <ArrowRight aria-hidden className="size-5" />
      </button>
      {notice && <p role="status" className="mt-3 text-sm text-muted">Online payment is not connected yet. No money has been charged.</p>}
    </Card>
  )
}
