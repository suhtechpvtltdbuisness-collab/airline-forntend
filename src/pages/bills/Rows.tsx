import type { ReactNode } from 'react'

/**
 * Label and value pairs; empty values are shown as "NA" so every required field is visible.
 * `compact` is for the long receipt: smaller text in two columns on wider screens (one on phones).
 */
export default function Rows({ rows, compact }: { rows: [string, ReactNode][]; compact?: boolean }) {
  if (compact) {
    return (
      <dl className="mb-4 grid gap-x-8 rounded-xl border border-line px-4 py-1 text-sm sm:grid-cols-2 print:grid-cols-2 print:border-0 print:px-0">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-line py-2 last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right font-semibold [overflow-wrap:anywhere] text-navy">{value || 'NA'}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <dl className="mb-4 divide-y divide-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 py-2">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-semibold [overflow-wrap:anywhere] text-navy">{value || 'NA'}</dd>
        </div>
      ))}
    </dl>
  )
}
