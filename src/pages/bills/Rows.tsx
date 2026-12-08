import type { ReactNode } from 'react'

/** Label and value pairs; empty values are shown as "NA" so every required field is visible. */
export default function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mb-4 divide-y divide-line">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4 py-2">
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-semibold break-all text-navy">{value || 'NA'}</dd>
        </div>
      ))}
    </dl>
  )
}
