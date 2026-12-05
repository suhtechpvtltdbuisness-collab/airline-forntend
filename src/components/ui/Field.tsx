import { ChevronDown } from 'lucide-react'
import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../../utils/format'
import { restrict } from '../../utils/input'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; options?: string[]; ref?: Ref<HTMLInputElement> }

const control = 'mt-1 min-w-0 bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-ink'

export default function Field({ label, options, className, ...props }: Props) {
  return (
    <label className={cn('relative block h-20 rounded-xl border border-line bg-soft px-4 py-3 focus-within:border-brand', className)}>
      <span className="block text-xs text-muted">{label}</span>
      {options ? (
        <>
          {/* The select covers the whole box, so a click anywhere opens the list. */}
          <select name={props.name} defaultValue={props.defaultValue} className="absolute inset-0 size-full cursor-pointer appearance-none truncate rounded-xl bg-transparent pt-6 pr-11 pl-4 text-sm font-semibold text-ink outline-none">
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-navy" />
        </>
      ) : (
        <input className={cn(control, 'w-full')} {...restrict(props)} />
      )}
    </label>
  )
}
