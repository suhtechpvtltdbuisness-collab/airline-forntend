import SeatTile, { SeatLegend, type SeatState } from '../../components/ui/SeatTile'
import { inr } from '../../utils/format'

export interface Seat {
  number: string
  fare?: number
  booked?: boolean
  female?: boolean
}

interface Props {
  seats: Seat[]
  selected: string[]
  onToggle: (seat: string) => void
  /** Ladies' seats are closed to others when this is set to a different gender. */
  gender?: string
}

const decks: Record<string, string> = { L: 'Lower deck', U: 'Upper deck' }

/** A sleeper coach: one berth, the aisle, then two berths in each row. */
export default function SeatMap({ seats, selected, onToggle, gender }: Props) {
  const groups = [...new Set(seats.map((seat) => (decks[seat.number[0]] ? seat.number[0] : '')))]

  return (
    <div className="space-y-4">
      <SeatLegend states={['available', 'selected', ...(seats.some((seat) => seat.female) ? ['female' as const] : []), 'booked']} />
      <div className="flex flex-wrap items-start justify-center gap-6">
        {groups.map((deck) => (
          <div key={deck} className="w-full max-w-72 rounded-t-[3rem] rounded-b-2xl border-2 border-[#dbe6fb] bg-[#f6f8ff] px-4 pt-5 pb-4">
            <p className="mb-4 flex justify-between border-b border-[#dbe6fb] px-2 pb-3 text-xs font-bold text-navy"><span>{decks[deck] ?? 'Seats'}</span><span className="text-muted">Front ↑</span></p>
            <div className="grid grid-cols-[auto_1.5rem_auto_auto] justify-center gap-x-2 gap-y-3">
              {seats.filter((seat) => (decks[seat.number[0]] ? seat.number[0] : '') === deck).map((seat, index) => {
                const closed = seat.booked || (seat.female && gender !== undefined && gender !== 'Female')
                const state: SeatState = selected.includes(seat.number) ? 'selected' : seat.booked ? 'booked' : seat.female ? 'female' : 'available'
                return (
                  <div key={seat.number} className="text-center" style={{ gridColumnStart: [1, 3, 4][index % 3] }}>
                    <SeatTile number={seat.number} state={state} disabled={closed} shape="h-16 w-12" onClick={() => onToggle(seat.number)} />
                    <p className="text-xs font-bold text-navy">{seat.number}</p>
                    <p className="text-[0.6875rem] text-muted">{seat.booked ? 'Booked' : seat.female ? 'Female' : seat.fare !== undefined && inr(seat.fare)}</p>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
