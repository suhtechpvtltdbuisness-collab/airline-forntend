import { ArrowRightLeft } from 'lucide-react'
import { useState } from 'react'
import Chevron from '../../components/ui/Chevron'
import type { SearchField } from './searchConfig'

export default function SearchFields({ fields, swappable }: { fields: SearchField[]; swappable: boolean }) {
  const [values, setValues] = useState(() => fields.map((f) => f.value))
  const swap = () => setValues(([from, to, ...rest]) => [to, from, ...rest])
  const setValue = (index: number, value: string) => setValues(values.map((v, i) => (i === index ? value : v)))

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {fields.map(({ label, select }, index) => (
        <div key={label} className="relative">
          <label className="block h-20 rounded-xl border border-line bg-soft px-4 py-3 focus-within:border-brand">
            <span className="block text-xs text-muted">{label}</span>
            <span className="mt-1 flex items-center gap-2 text-sm font-semibold">
              <input
                value={values[index]}
                onChange={(e) => setValue(index, e.target.value)}
                required
                className="field-sizing-content max-w-full min-w-8 bg-transparent outline-none"
              />
              {select && <Chevron />}
            </span>
          </label>
          {swappable && index === 0 && (
            <button type="button" onClick={swap} aria-label="Swap cities" className="absolute top-5 -right-7 z-10 hidden size-10 place-items-center rounded-full border border-line bg-white text-navy lg:grid">
              <ArrowRightLeft className="size-5" />
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
