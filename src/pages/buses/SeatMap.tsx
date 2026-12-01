import { bookedSeats, femaleSeats, seats } from '../../data/buses'
import { cn } from '../../utils/format'

interface Props {
  selected: string | null
  gender: string
  onSelect: (seat: string | null) => void
}

export default function SeatMap({ selected, gender, onSelect }: Props) {
  return (
    <div className="grid w-full max-w-90 grid-cols-3 gap-4 bg-soft p-6 pr-10">
      {seats.map((seat) => {
        const booked = bookedSeats.includes(seat)
        const female = femaleSeats.includes(seat)
        const active = seat === selected
        return (
          <button
            key={seat}
            disabled={booked || (female && gender !== 'Female')}
            aria-pressed={active}
            onClick={() => onSelect(active ? null : seat)}
            className={cn(
              'flex h-[4.9375rem] flex-col justify-between rounded-lg border p-3 text-left text-sm font-semibold',
              active ? 'border-brand bg-brand text-white' : booked ? 'border-line bg-line text-muted' : female ? 'border-amber-500 bg-white text-navy' : 'border-line bg-white text-navy',
            )}
          >
            {seat}
            <span className={cn('text-xs font-normal', !active && 'text-muted')}>{booked ? 'Booked' : female ? 'Female' : '₹899'}</span>
          </button>
        )
      })}
    </div>
  )
}
