import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'
import BrandMark from '../bills/BrandMark'
import { ServiceIcon, labelOf } from '../bills/serviceCatalog'

// The services people use most. Every other one is behind "View all".
const QUICK = ['mobile-prepaid', 'dth', 'electricity', 'fastag', 'credit-card', 'gas', 'water', 'broadband']

interface Props { category: string; number: string; onCategory: (id: string) => void; onNumber: (value: string) => void }

/** The home page's Recharge & Bills tab: pick a service, type the number, carry on. Sits inside the search form. */
export default function RechargePanel({ category, number, onCategory, onNumber }: Props) {
  const mobile = category === 'mobile-prepaid'
  const pick = (id: string) => {
    // A mobile number means nothing to the other services, so it is not carried over.
    if ((id === 'mobile-prepaid') !== mobile) onNumber('')
    onCategory(id)
  }

  return (
    <div className="space-y-5 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:pl-2">
        <div className="flex items-center gap-4">
          {/* Brand rule: the B mnemonic, with "Bill Payment" under it, opens the page listing every category. */}
          <Link to="/recharge" aria-label="Bill Payment: see all categories" className="flex flex-col items-center gap-1 rounded-xl bg-white px-2 py-1">
            <BrandMark name="b-mnemonic" />
            <span className="text-xs font-semibold text-navy">Bill Payment</span>
          </Link>
          <p className="text-sm text-muted"><span className="mr-3 font-semibold text-brand">Everyday essentials, made easy</span>Recharge · Bills · More</p>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/recharge" className="text-sm font-semibold text-brand hover:underline">View all services →</Link>
          <BrandMark name="bharat-connect" />
        </div>
      </div>

      <div role="radiogroup" aria-label="Service" className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {QUICK.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={category === id}
            onClick={() => pick(id)}
            className={cn('flex flex-col items-center gap-2 rounded-2xl border-2 px-1 py-3 text-center transition', category === id ? 'border-brand bg-brand/5' : 'border-transparent hover:bg-[#f4f7ff]')}
          >
            <ServiceIcon id={id} />
            <span className="text-xs leading-4 font-semibold text-navy">{labelOf(id)}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
        <label className="flex h-14 items-center gap-3 rounded-2xl border border-[#e3e9f7] bg-[#f4f7ff] px-5 focus-within:border-brand">
          {mobile && <span className="font-semibold text-navy">+91</span>}
          <input
            key={String(mobile)}
            name="number"
            required
            aria-label={mobile ? 'Mobile number' : 'Consumer or account number'}
            inputMode={mobile ? 'numeric' : undefined}
            maxLength={mobile ? 10 : 30}
            pattern={mobile ? '[6-9][0-9]{9}' : '[A-Za-z0-9]{3,30}'}
            title={mobile ? 'A 10 digit mobile number' : '3 to 30 letters or digits'}
            placeholder={mobile ? 'Enter mobile number' : `Enter ${labelOf(category).toLowerCase()} number`}
            value={number}
            onChange={(event) => onNumber(mobile ? event.target.value.replace(/\D/g, '') : event.target.value.replace(/[^A-Za-z0-9]/g, ''))}
            className="w-full bg-transparent font-semibold text-navy outline-none placeholder:font-normal placeholder:text-muted"
          />
        </label>
        <button type="submit" className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#ffd75e] to-[#f7b61c] px-8 text-base font-bold whitespace-nowrap text-navy shadow-[0_0.375rem_1rem_rgb(247_182_28/0.45),inset_0_1px_0_#fff] transition hover:brightness-95 active:translate-y-0.5">
          Proceed <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  )
}
