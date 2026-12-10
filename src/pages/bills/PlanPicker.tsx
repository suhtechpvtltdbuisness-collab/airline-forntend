import BrandMark from './BrandMark'
import { Check, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { type Plan } from '../../lib/bills'
import { cn, inr } from '../../utils/format'

interface Props { plans: Plan[] | null; error?: string; value: string; onChange: (id: string) => void }

/** The operator's recharge plans, grouped by what they are for, with the price first. */
export default function PlanPicker({ plans, error, value, onChange }: Props) {
  const [picked, setCategory] = useState('')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => [...new Set((plans ?? []).map((p) => p.category || 'Other'))], [plans])
  // The first plan type is open until the user picks one. A search by amount looks in every type.
  const category = categories.includes(picked) ? picked : categories[0]
  const amount = query.trim()
  const shown = (plans ?? []).filter((p) =>
    amount ? String(p.amountPaise / 100).startsWith(amount) : (p.category || 'Other') === category)

  return (
    <Card step="02" title="Choose a plan" subtitle="Plans for your operator." aside={<BrandMark name="b-mnemonic" />}>
      <LiveStatus loading={!plans && !error} error={error ?? ''} />
      {plans && !plans.length && <p className="text-muted">No plans are listed for this operator. Please try again later.</p>}
      {plans && plans.length > 0 && (
        <div className="space-y-4">
          <label className="flex items-center gap-2 rounded-xl border border-[#e3e9f7] bg-[#f4f7ff] px-4 py-3">
            <Search aria-hidden className="size-5 text-muted" />
            <input
              inputMode="numeric"
              aria-label="Search by amount"
              placeholder="Search by amount, for example 299"
              value={query}
              onChange={(event) => setQuery(event.target.value.replace(/\D/g, ''))}
              className="w-full bg-transparent font-semibold text-navy outline-none placeholder:font-normal"
            />
          </label>

          <div role="tablist" aria-label="Plan types" className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={!amount && category === name}
                onClick={() => { setCategory(name); setQuery('') }}
                className={cn('shrink-0 rounded-full border px-4 py-2 text-sm font-semibold', !amount && category === name ? 'border-navy bg-navy text-white' : 'border-[#e3e9f7] bg-white text-navy')}
              >
                {name}
              </button>
            ))}
          </div>

          {!shown.length && <p className="text-muted">No plan matches your search.</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            {shown.map((plan) => {
              const chosen = plan.id === value
              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={chosen}
                  onClick={() => onChange(plan.id)}
                  className={cn('flex items-start justify-between gap-3 rounded-2xl border-2 bg-white p-4 text-left', chosen ? 'border-brand shadow-[0_0_0_3px_rgb(0_116_42/0.12)]' : 'border-[#e3e9f7]')}
                >
                  <span>
                    <span className="block text-2xl font-bold text-navy">{inr(plan.amountPaise / 100)}</span>
                    <span className="mt-1 block text-sm leading-5 text-muted">{plan.description}</span>
                  </span>
                  {chosen && <Check aria-label="Selected" className="size-6 shrink-0 text-brand" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </Card>
  )
}
