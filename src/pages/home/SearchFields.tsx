import { Armchair, Building2, CalendarDays, Check, ChevronDown, IndianRupee, LayoutGrid, MapPin, Smartphone, Users } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../utils/format'
import type { FieldIcon, SearchField } from './searchConfig'

const icons: Record<FieldIcon, ReactNode> = {
  pin: <MapPin className="fill-navy stroke-white" />,
  calendar: <CalendarDays />,
  people: <Users className="fill-navy" />,
  phone: <Smartphone />,
  grid: <LayoutGrid />,
  building: <Building2 />,
  rupee: <IndianRupee />,
}

export type Values = Record<string, string>

const box = 'relative flex h-14 min-w-0 items-center gap-2.5 rounded-2xl border border-[#dfe6f5] bg-[#f6f8ff] px-3.5 text-navy shadow-[0_0.125rem_0.5rem_rgb(7_29_73/0.05)] focus-within:border-navy'
const text = 'min-w-0 flex-1 truncate text-left text-[0.9375rem] font-medium'
const icon = (name: FieldIcon) => <span className="shrink-0 [&>svg]:size-6">{icons[name]}</span>
const chevron = <ChevronDown className="pointer-events-none size-5 shrink-0" />
// An invisible control stretched over the box, so a click anywhere opens it and the design stays as drawn.
const cover = 'absolute inset-0 size-full cursor-pointer opacity-0'

export const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in local time
const shortDate = (value: string) => new Date(`${value}T00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

const classes = ['Economy', 'Premium Economy', 'Business', 'First Class']
const groups = [['adults', 'Adults', 1], ['children', 'Children', 0], ['infants', 'Infants', 0]] as const

/** Popup state that closes on an outside click or Escape. */
function usePopup() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !ref.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close) }
  }, [open])

  return { open, setOpen, ref }
}

const className = (value: string) => (value === 'First Class' ? value : `${value} Class`).replace('Premium Economy Class', 'Premium Economy')

function CabinClass({ label, value = classes[0], onChange }: { label: string; value?: string; onChange: (value: string) => void }) {
  const { open, setOpen, ref } = usePopup()

  return (
    <div ref={ref} className="relative min-w-0">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className={cn(box, 'w-full cursor-pointer')}>
        <span className="min-w-0 flex-1 text-left">
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#2f55d4]"><Armchair aria-hidden className="size-4 shrink-0 text-navy" /> <span className="truncate">{label}</span></span>
          <span className="block truncate text-[0.9375rem] font-semibold">{className(value)}</span>
        </span>
        {chevron}
      </button>
      {open && (
        <ul role="listbox" aria-label={label} className="absolute top-full right-0 z-30 mt-2 w-full min-w-52 rounded-2xl border border-[#dfe6f5] bg-white p-1.5 text-[0.9375rem] font-medium text-navy shadow-xl">
          {classes.map((name) => (
            <li key={name} role="option" aria-selected={name === value}>
              <button type="button" onClick={() => { onChange(name); setOpen(false) }} className={cn('flex h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-left', name === value ? 'bg-[#dfe8ff] text-[#1f45c4]' : 'hover:bg-[#f4f7ff]')}>
                {className(name)}
                {name === value && <Check aria-hidden className="size-5 shrink-0" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function People({ label, values, set }: { label: string; values: Values; set: (name: string, value: string) => void }) {
  const { open, setOpen, ref } = usePopup()

  const count = (name: string, min: number) => Number(values[name] ?? min)
  const total = groups.reduce((sum, [name, , min]) => sum + count(name, min), 0)
  const chosen = values.adults || values.children || values.infants

  return (
    <div ref={ref} className="relative min-w-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cn(box, 'w-full cursor-pointer')}>
        {icon('people')}
        <span className={cn(text, chosen ? 'text-ink' : 'text-[#2b3b66]')}>{chosen ? `${total} ${total === 1 ? 'Passenger' : 'Passengers'}` : label}</span>
        {chevron}
      </button>
      {open && (
        <div className="absolute top-full right-0 z-30 mt-2 w-64 space-y-3 rounded-2xl border border-[#dfe6f5] bg-white p-4 text-sm font-semibold text-navy shadow-xl">
          {groups.map(([name, title, min]) => (
            <div key={name} className="flex items-center justify-between">
              <span>{title}</span>
              <span className="flex items-center gap-3">
                <button type="button" aria-label={`Fewer ${title}`} disabled={count(name, min) <= min} onClick={() => set(name, String(count(name, min) - 1))} className="size-8 rounded-lg border border-line disabled:opacity-40">−</button>
                <span className="w-4 text-center">{count(name, min)}</span>
                {/* At most nine seats, and one lap infant per adult. */}
                <button type="button" aria-label={`More ${title}`} disabled={total >= 9 || (name === 'infants' && count(name, min) >= count('adults', 1))} onClick={() => set(name, String(count(name, min) + 1))} className="size-8 rounded-lg border border-line disabled:opacity-40">+</button>
              </span>
            </div>
          ))}
          <button type="button" onClick={() => setOpen(false)} className="h-10 w-full rounded-lg bg-brand text-white">Done</button>
        </div>
      )}
    </div>
  )
}

interface Props { fields: SearchField[]; values: Values; set: (name: string, value: string) => void }

export default function SearchFields({ fields, values, set }: Props) {
  return (
    <>
      {fields.map((field) => {
        const { name, label } = field
        const value = values[name] ?? ''
        const shared = { name, value, required: !field.optional, 'aria-label': label }
        if (field.type === 'people') return <People key={name} label={label} values={values} set={set} />
        if (field.type === 'class') return <CabinClass key={name} label={label} value={values[name]} onChange={(next) => set(name, next)} />
        return (
          <label key={name} className={box}>
            {icon(field.icon)}
            {field.type === 'text' ? (
              <input {...shared} placeholder={label} pattern={field.pattern} title={field.hint} inputMode={field.numeric ? 'numeric' : 'text'} onChange={(event) => set(name, event.target.value)} className={cn(text, 'bg-transparent text-ink outline-none placeholder:text-[#2b3b66]')} />
            ) : (
              <>
                <span className={cn(text, value ? 'text-ink' : 'text-[#2b3b66]')}>
                  {!value ? label : field.type === 'date' ? shortDate(value) : field.options.find((option) => option.value === value)?.label ?? label}
                </span>
                {chevron}
                {field.type === 'date' ? (
                  <input {...shared} type="date" min={(field.after && values[field.after]) || today()} onChange={(event) => set(name, event.target.value)} onClick={(event) => { try { event.currentTarget.showPicker() } catch { /* the browser opens its own picker */ } }} className={cover} />
                ) : (
                  <select {...shared} onChange={(event) => set(name, event.target.value)} className={cover}>
                    <option value="" disabled={!field.optional}>{label}</option>
                    {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                )}
              </>
            )}
          </label>
        )
      })}
    </>
  )
}
