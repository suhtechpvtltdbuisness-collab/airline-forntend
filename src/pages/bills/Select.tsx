import type { SelectHTMLAttributes } from 'react'

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label: string }

export default function Select({ label, children, ...props }: Props) {
  return (
    <label className="block rounded-xl border border-line bg-soft px-4 py-3 focus-within:border-brand">
      <span className="block text-xs text-muted">{label}</span>
      <select {...props} className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none">{children}</select>
    </label>
  )
}
