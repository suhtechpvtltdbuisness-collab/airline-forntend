import { inr } from '../../utils/format'
import Card from './Card'

export default function FareSummary({ rows, note }: { rows: [string, number][]; note?: string }) {
  const total = rows.reduce((sum, [, amount]) => sum + amount, 0)
  return (
    <Card title="Fare summary">
      {note && <p className="mb-3 text-sm font-semibold text-navy">{note}</p>}
      <dl className="max-w-60 leading-[1.375rem] text-muted">
        {rows.map(([label, amount]) => (
          <div key={label} className="flex justify-between">
            <dt>{label}</dt>
            <dd>{inr(amount)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xl font-semibold text-navy">Total payable <span className="ml-1">{inr(total)}</span></p>
      <p className="mt-4 text-xs text-muted">All amounts in INR. Sample fare.</p>
    </Card>
  )
}
