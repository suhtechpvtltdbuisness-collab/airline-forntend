import { ArrowRight, Plane } from 'lucide-react'
import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext'
import { cn } from '../../utils/format'
import { searchFields, submitLabels, tabs, type Tab } from './searchConfig'
import SearchFields from './SearchFields'
import TripToggle from './TripToggle'

export default function SearchPanel() {
  const [params, setParams] = useSearchParams()
  const { roundTrip, update } = useBooking()
  const navigate = useNavigate()
  const tab = tabs.find((t) => t.id === params.get('tab'))?.id ?? 'flights'

  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate(tab === 'recharge' ? '/recharge/mobile/details' : `/${tab}/results`)
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-4 pt-0 shadow-[0_1.5rem_3rem_rgb(0_0_0/0.35)] sm:p-7 sm:pt-0">
      <div className="relative -mt-4 grid rounded-2xl border border-[#e3e9f7] bg-[#f4f7ff] shadow-[0_0.25rem_1rem_rgb(7_29_73/0.08)] sm:grid-cols-3 lg:mx-auto lg:ml-[20%] lg:w-[60%]" role="tablist">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams({ tab: id as Tab }, { replace: true, preventScrollReset: true })}
            className={cn(
              'flex h-14 items-center justify-center gap-3 rounded-2xl text-base font-bold transition sm:h-[3.75rem] lg:text-lg',
              tab === id ? '-translate-y-1 bg-gradient-to-b from-[#ffd75e] to-[#f7b61c] text-navy shadow-[0_0.375rem_1rem_rgb(247_182_28/0.45),inset_0_1px_0_#fff] ring-1 ring-white' : 'text-navy',
            )}
          >
            <Icon className={cn('size-6', id === 'flights' && 'fill-navy')} /> {label}
          </button>
        ))}
      </div>
      <div className="flex min-h-14 items-center pt-4 pb-3 sm:pl-2">
        {tab === 'recharge' ? (
          <p className="text-sm text-muted"><span className="mr-3 font-semibold text-brand">Everyday essentials, made easy</span>Mobile · Utilities · More</p>
        ) : (
          <TripToggle roundTrip={roundTrip} onChange={(value) => update({ roundTrip: value })} />
        )}
      </div>
      <div key={`${tab}-${roundTrip}`} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
        <SearchFields fields={searchFields(tab, roundTrip)} />
        <button type="submit" className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#ffd75e] to-[#f7b61c] px-5 text-base font-bold whitespace-nowrap text-navy shadow-[0_0.375rem_1rem_rgb(247_182_28/0.45),inset_0_1px_0_#fff] transition hover:brightness-95 active:translate-y-0.5 sm:col-span-2 lg:col-span-1">
          {tab === 'flights' && <Plane className="size-6 fill-navy" />} {submitLabels[tab]} <ArrowRight className="size-5" />
        </button>
      </div>
    </form>
  )
}
