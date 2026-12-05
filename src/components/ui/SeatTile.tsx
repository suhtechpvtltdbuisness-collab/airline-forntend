import { Check, X } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/format'

export type SeatState = 'available' | 'selected' | 'premium' | 'female' | 'booked'

const looks: Record<SeatState, string> = {
  available: 'border-[#d3d9e8] bg-gradient-to-b from-[#eef0f6] to-[#dde1ec]',
  selected: 'border-[#2563d9] bg-gradient-to-b from-[#4a8cf5] to-[#2f6fe0] text-white',
  premium: 'border-[#efc54c] bg-gradient-to-b from-[#ffe59a] to-[#fbd461]',
  female: 'border-[#eda2c4] bg-gradient-to-b from-[#fde1ee] to-[#f8c6de]',
  booked: 'border-[#c6ccda] bg-[#d5d9e4] text-[#6d7890]',
}

/** The picture of a seat, used by the seat maps and their legends. */
export function SeatShape({ state, className }: { state: SeatState; className?: string }) {
  return (
    <span aria-hidden className={cn('relative grid shrink-0 place-items-center rounded-[0.5rem] border shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_0.125rem_0.25rem_rgb(7_29_73/0.12)]', looks[state], className)}>
      {state === 'selected' ? <Check className="size-3/5" strokeWidth={3.5} /> : state === 'booked' ? <X className="size-3/5" strokeWidth={3} /> : <span className="absolute inset-x-1/5 bottom-[14%] h-px bg-[#071d49]/20" />}
    </span>
  )
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { number: string; state: SeatState; shape?: string }

export default function SeatTile({ number, state, shape = 'size-10 sm:size-[2.9375rem]', ...props }: Props) {
  return (
    <button type="button" aria-label={`Seat ${number}, ${state}`} aria-pressed={state === 'selected'} title={number} disabled={state === 'booked'} className="inline-flex rounded-[0.5rem] align-top transition enabled:hover:-translate-y-0.5" {...props}>
      <SeatShape state={state} className={shape} />
    </button>
  )
}

export function SeatLegend({ states }: { states: SeatState[] }) {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-medium text-navy">
      {states.map((state) => (
        <li key={state} className="flex items-center gap-2.5 capitalize">
          <SeatShape state={state} className="size-7" /> {state}
        </li>
      ))}
    </ul>
  )
}

/** Adds or removes a seat. When every traveller has one, a new choice replaces the oldest. */
export const toggleSeat = (chosen: string[], seat: string, max: number) =>
  chosen.includes(seat) ? chosen.filter((item) => item !== seat) : [...chosen, seat].slice(-max)
