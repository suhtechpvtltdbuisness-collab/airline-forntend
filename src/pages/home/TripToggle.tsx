import { cn } from '../../utils/format'

export default function TripToggle({ roundTrip, onChange }: { roundTrip: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex gap-8 text-sm font-semibold" role="radiogroup" aria-label="Trip type">
      {['One Way', 'Round Trip'].map((label, index) => {
        const active = roundTrip === Boolean(index)
        return (
          <label key={label} className={cn('flex items-center gap-2', active ? 'text-[#2f55d4]' : 'text-navy')}>
            <input type="radio" name="trip" checked={active} onChange={() => onChange(Boolean(index))} />
            {label}
          </label>
        )
      })}
    </div>
  )
}
