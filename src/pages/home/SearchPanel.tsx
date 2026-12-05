import { ArrowRight, Plane } from 'lucide-react'
import { useState, type CSSProperties, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useBooking } from '../../context/BookingContext'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import { fallback, searchFields, submitLabels, tabs, type Tab } from './searchConfig'
import SearchFields, { type Values } from './SearchFields'
import TripToggle from './TripToggle'

export default function SearchPanel() {
  const [params, setParams] = useSearchParams()
  const { roundTrip, cabin, returnCabin, update } = useBooking()
  const navigate = useNavigate()
  const tab = tabs.find((t) => t.id === params.get('tab'))?.id ?? 'flights'

  // Each tab keeps its own entries.
  const [entries, setEntries] = useState<Record<Tab, Values>>({ flights: {}, buses: {}, recharge: {} })
  const [error, setError] = useState('')
  // Cabin classes live in the booking context, so the later booking steps can show them.
  const values: Values = tab === 'flights' ? { ...entries[tab], cabin, returnCabin } : entries[tab]
  const set = (name: string, value: string) => {
    setError('')
    if (name === 'cabin' || name === 'returnCabin') return update({ [name]: value })
    setEntries((all) => {
      const next = { ...all[tab], [name]: value }
      // A return date earlier than the departure no longer makes sense.
      if (name === 'date' && next.return && next.return < value) next.return = ''
      return { ...all, [tab]: next }
    })
  }

  // The response format is not documented, so any entry that lacks a code or name is skipped.
  const airports = useApi<{ code?: string; city?: string; name?: string }[]>('/b2c/flights/airports').data
  const cities = useApi<(string | { name?: string })[]>('/b2c/buses/cities').data
  const operators = useApi<{ id?: string; name?: string }[]>('/b2c/recharge/operators').data
  const live = {
    airports: airports?.flatMap(({ code, city, name }) => (code ? [{ value: code, label: `${city ?? name ?? code} (${code})` }] : [])),
    cities: cities?.flatMap((item) => { const name = typeof item === 'string' ? item : item.name; return name ? [{ value: name, label: name }] : [] }),
    operators: operators?.flatMap(({ id, name }) => (id ? [{ value: id, label: name ?? id }] : [])),
  }
  const lists = {
    airports: live.airports?.length ? live.airports : fallback.airports,
    cities: live.cities?.length ? live.cities : fallback.cities,
    operators: live.operators?.length ? live.operators : fallback.operators,
  }

  const fields = searchFields(tab, roundTrip, lists)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (values.from && values.from === values.to) return setError('From and To city must be different.')
    const search = new URLSearchParams(// Only visible fields are sent, so a one-way search drops an earlier return date and class.
    Object.entries(values).filter(([name, value]) => value && (['adults', 'children', 'infants'].includes(name) || fields.some((field) => field.name === name))))
    const path = tab !== 'recharge' ? `/${tab}/results` : values.category === 'mobile' ? '/recharge/mobile/details' : `/recharge/${values.category}`
    navigate(`${path}?${search}`)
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
      <div key={`${tab}-${roundTrip}`} className={cn('grid gap-3 sm:grid-cols-2', fields.length > 5 ? 'lg:grid-cols-4' : 'lg:grid-cols-[repeat(var(--fields),minmax(0,1fr))_auto]')} style={{ '--fields': fields.length } as CSSProperties}>
        <SearchFields fields={fields} values={values} set={set} />
        <button type="submit" className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#ffd75e] to-[#f7b61c] px-5 text-base font-bold whitespace-nowrap text-navy shadow-[0_0.375rem_1rem_rgb(247_182_28/0.45),inset_0_1px_0_#fff] transition hover:brightness-95 active:translate-y-0.5 sm:col-span-2 lg:col-span-1">
          {tab === 'flights' && <Plane className="size-6 fill-navy" />} {submitLabels[tab]} <ArrowRight className="size-5" />
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
    </form>
  )
}
