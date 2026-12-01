import type { FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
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
    <form onSubmit={submit} className="rounded-3xl bg-white p-4 shadow-[inset_0_1px_0_#fff,0_0.625rem_0_#b9c4dc,0_1.75rem_3rem_rgb(0_0_0/0.4)] sm:p-6 sm:pb-9">
      <div className="grid rounded-2xl bg-soft shadow-[inset_0_0.1875rem_0.5rem_rgb(7_29_73/0.12)] sm:grid-cols-3" role="tablist">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setParams({ tab: id as Tab }, { replace: true, preventScrollReset: true })}
            className={cn('flex h-14 items-center justify-center gap-5 rounded-2xl text-lg font-semibold sm:h-16 sm:text-base lg:pr-11 lg:text-xl', tab === id ? 'raised-green -translate-y-1 text-white' : 'text-navy')}>
            <Icon className={cn('size-6', tab === id && 'text-sun')} /> {label}
          </button>
        ))}
      </div>
      <div className="flex min-h-18 items-center pt-2.5 pb-3.5">
        {tab === 'recharge' ? (
          <p className="text-sm text-muted"><span className="mr-3 font-semibold text-brand">Everyday essentials, made easy</span>Mobile · Utilities · More</p>
        ) : (
          <TripToggle roundTrip={roundTrip} onChange={(value) => update({ roundTrip: value })} />
        )}
      </div>
      <SearchFields key={`${tab}-${roundTrip}`} fields={searchFields(tab, roundTrip)} swappable={tab !== 'recharge'} />
      <Button type="submit" className="raised-green pressable mt-8">
        {tab === 'flights' && <span aria-hidden>✈️</span>} {submitLabels[tab]}
      </Button>
    </form>
  )
}
