import { cn } from '../../utils/format'

export default function TripToggle({ roundTrip, onChange }: { roundTrip: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex text-sm font-semibold" role="radiogroup" aria-label="Trip type">
      {['One Way', 'Round Trip'].map((label, index) => {
        const active = roundTrip === Boolean(index)
        return (
          <label key={label} className={cn('flex w-[10.5rem] items-center gap-1.5 pl-2', active ? 'text-brand' : 'text-muted')}>
            <input type="radio" name="trip" checked={active} onChange={() => onChange(Boolean(index))} />
            {label}
          </label>
        )
      })}
    </div>
  )
}
