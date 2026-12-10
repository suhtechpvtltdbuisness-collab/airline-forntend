import type { ReactNode } from 'react'
import { cn } from '../../utils/format'

/**
 * Label and value pairs; empty values are shown as "NA" so every required field is visible.
 * `compact` is for the long receipt: smaller text in a box that scrolls on screen, shown whole when printed.
 */
export default function Rows({ rows, compact }: { rows: [string, ReactNode][]; compact?: boolean }) {
  return (
    <dl tabIndex={compact ? 0 : undefined} className={cn('mb-4 divide-y divide-line', compact && 'max-h-[22rem] overflow-y-auto rounded-xl border border-line px-4 text-sm print:max-h-none print:overflow-visible print:border-0 print:px-0')}>
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 py-2">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-semibold [overflow-wrap:anywhere] text-navy">{value || 'NA'}</dd>
        </div>
      ))}
    </dl>
  )
}
