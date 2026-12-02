import { Building2, CalendarDays, ChevronDown, IndianRupee, LayoutGrid, MapPin, Smartphone, Users } from 'lucide-react'
import type { ReactNode } from 'react'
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

export default function SearchFields({ fields }: { fields: SearchField[] }) {
  return (
    <>
      {fields.map(({ label, icon, select }) => (
        <label key={label} className="flex h-14 items-center gap-2.5 rounded-2xl border border-[#dfe6f5] bg-[#f6f8ff] px-3.5 text-navy shadow-[0_0.125rem_0.5rem_rgb(7_29_73/0.05)] focus-within:border-navy">
          <span className="shrink-0 [&>svg]:size-6">{icons[icon]}</span>
          <input placeholder={label} aria-label={label} className="min-w-0 flex-1 bg-transparent text-[0.9375rem] font-medium text-ink outline-none placeholder:text-[#2b3b66]" />
          {select && <ChevronDown className="size-5 shrink-0" />}
        </label>
      ))}
    </>
  )
}
