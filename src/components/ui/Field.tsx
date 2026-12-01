import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '../../utils/format'
import Chevron from './Chevron'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; options?: string[]; ref?: Ref<HTMLInputElement> }

const control = 'mt-1 min-w-0 bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-ink'

export default function Field({ label, options, className, ...props }: Props) {
  return (
    <label className={cn('block h-20 rounded-xl border border-line bg-soft px-4 py-3 focus-within:border-brand', className)}>
      <span className="block text-xs text-muted">{label}</span>
      {options ? (
        <span className="flex items-center gap-2">
          <select name={props.name} defaultValue={props.defaultValue} className={cn(control, 'field-sizing-content appearance-none')}>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
          <Chevron />
        </span>
      ) : (
        <input className={cn(control, 'w-full')} {...props} />
      )}
    </label>
  )
}
