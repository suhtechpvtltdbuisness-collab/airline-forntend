import { Armchair, ArrowRight, CircleCheck, Pencil, Plane, ShieldCheck, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toggleSeat } from '../../components/ui/SeatTile'
import { useBooking } from '../../context/BookingContext'
import { seatPrice } from '../../data/flights'
import { cabinLabel, readTripCabins } from '../../lib/cabin'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { cn, inr } from '../../utils/format'
import SeatCabin from './SeatCabin'
import { useTrip } from './useTrip'

interface LiveFare extends Priced { airline?: string; flightNumber?: string; from?: string; to?: string; departureAt?: string; arrivalAt?: string }

interface View {
  route: string
  when: string
  flight: { airline: string; number: string; depart: string; arrive: string; from: string; to: string; duration: string; status?: string }
  travellers: string[]
  editTo?: string
  fare: [string, number][]
}

const clock = (value?: string) => (value ? new Date(value).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : '—')

export default function FlightSeatsPage() {
  const [params] = useSearchParams()
  return params.get('quote') ? <LiveSeats /> : <SampleSeats />
}

/** A searched flight. The API takes no seat, so the choice is only a preference and is not charged. */
function LiveSeats() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { data, error } = useApi<LiveFare>(`/b2c/flights/fares/${encodeURIComponent(params.get('quote')!)}`)
  const count = Math.min(9, Math.max(1, Number(params.get('adults') ?? 1) + Number(params.get('children') ?? 0)))
  const [seats, setSeats] = useState<string[]>(params.get('seats')?.split(',') ?? [])
  const minutes = data?.departureAt && data.arrivalAt ? Math.round((Date.parse(data.arrivalAt) - Date.parse(data.departureAt)) / 60000) : 0
  const fare = data ? rupees(data) : undefined

  const next = (chosen: string[]) => {
    const search = new URLSearchParams(params)
    if (chosen.length) search.set('seats', chosen.join(','))
    else search.delete('seats')
    navigate(`/flights/book?${search}`)
  }

  return (
    <SeatScreen
      view={{
        route: data?.from ? `${data.from} → ${data.to}` : 'Your flight',
        when: data?.departureAt ? `${new Date(data.departureAt).toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })} • ${clock(data.departureAt)}` : error || 'Loading…',
        flight: { airline: data?.airline ?? 'Flight', number: data?.flightNumber ?? '', depart: clock(data?.departureAt), arrive: clock(data?.arrivalAt), from: data?.from ?? '', to: data?.to ?? '', duration: minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : '' },
        travellers: Array.from({ length: count }, (_, index) => `Traveller ${index + 1} · ${cabinLabel(readTripCabins(params).current)}`),
        fare: fare === undefined ? [] : [[`Fare (${count} × ${inr(fare)})`, fare * count]],
      }}
      seats={seats}
      onToggle={(seat) => setSeats(toggleSeat(seats, seat, count))}
      note="This seat map is a sample. Your choice is not reserved or charged, because seat booking is not available from the airline system yet."
      action="Continue to Traveller Details"
      onContinue={() => next(seats)}
      onSkip={() => next([])}
    />
  )
}

/** The prototype booking, between traveller details and review. A round trip picks each direction. */
function SampleSeats() {
  const { traveller, flightSeats, update } = useBooking()
  const { roundTrip, fare, cabins } = useTrip()
  const navigate = useNavigate()
  const [leg, setLeg] = useState<'out' | 'back'>('out')
  const back = roundTrip && leg === 'back'
  const key = back ? 'back' : 'out'
  const [base, taxes, fee] = fare

  const proceed = () => {
    if (roundTrip && leg === 'out') return setLeg('back')
    navigate('/flights/review')
  }

  return (
    <SeatScreen
      view={{
        route: back ? 'Mumbai → Delhi' : 'Delhi → Mumbai',
        when: back ? 'Sat, 12 Dec • 05:00 PM' : 'Sat, 05 Dec • 08:00 AM',
        flight: { airline: 'IndiGo', number: back ? '6E-2032' : '6E-2031', depart: back ? '05:00 PM' : '08:00 AM', arrive: back ? '07:10 PM' : '10:10 AM', from: back ? 'Mumbai' : 'New Delhi', to: back ? 'New Delhi' : 'Mumbai', duration: '2h 10m', status: 'On Time' },
        travellers: [`${traveller.name} · ${cabins}`],
        editTo: '/flights/travellers',
        fare: [['Base Fare', base], ['Taxes & Fees', taxes + fee]],
      }}
      tabs={roundTrip ? <Legs leg={leg} onChange={setLeg} /> : undefined}
      seats={flightSeats[key]}
      charged={flightSeats.out.length + (roundTrip ? flightSeats.back.length : 0)}
      onToggle={(seat) => update({ flightSeats: { ...flightSeats, [key]: toggleSeat(flightSeats[key], seat, 1) } })}
      price={seatPrice}
      action={roundTrip && leg === 'out' ? 'Choose Return Seat' : 'Continue to Review'}
      onContinue={proceed}
      onSkip={() => { update({ flightSeats: { ...flightSeats, [key]: [] } }); proceed() }}
    />
  )
}

function Legs({ leg, onChange }: { leg: 'out' | 'back'; onChange: (leg: 'out' | 'back') => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {([['out', 'Departure flight'], ['back', 'Return flight']] as const).map(([value, label]) => (
        <button key={value} type="button" aria-pressed={leg === value} onClick={() => onChange(value)} className={cn('h-12 rounded-xl text-sm font-bold', leg === value ? 'bg-navy text-white' : 'card bg-white text-navy')}>{label}</button>
      ))}
    </div>
  )
}

interface ScreenProps {
  view: View
  tabs?: React.ReactNode
  seats: string[]
  charged?: number
  price?: number
  note?: string
  action: string
  onToggle: (seat: string) => void
  onContinue: () => void
  onSkip: () => void
}

const chip = 'card flex min-h-[4.25rem] items-center gap-4 bg-white px-5 text-navy'

function SeatScreen({ view, tabs, seats, charged = seats.length, price, note, action, onToggle, onContinue, onSkip }: ScreenProps) {
  const { flight } = view
  const rows: [string, number][] = price ? [...view.fare, [`Seat Selection (${charged} seat${charged === 1 ? '' : 's'})`, charged * price]] : view.fare
  const total = rows.reduce((sum, [, amount]) => sum + amount, 0)
  const count = view.travellers.length

  return (
    <div className="bg-[#f4f6fd]">
      <div className="mx-auto max-w-[90rem] px-4 pt-5 pb-12 lg:px-8">
        <header className="flex flex-wrap items-center gap-5">
          <span className="grid size-[4.625rem] shrink-0 place-items-center rounded-full bg-[#dfeafd]"><Plane aria-hidden className="size-9 fill-[#4a8cf5] text-[#4a8cf5]" /></span>
          <div className="mr-auto">
            <h1 className="text-3xl font-bold text-navy sm:text-[2.25rem]/[2.75rem]">Select Your Seat</h1>
            <p className="text-[#3d4d73]">Choose your preferred seat for a comfortable journey.</p>
          </div>
          <div className={chip}>
            <Plane aria-hidden className="size-7 fill-[#5a6b94] text-[#5a6b94]" />
            <p className="text-sm"><span className="block text-base font-bold">{view.route}</span>{view.when}</p>
          </div>
          <div className={chip}>
            <User aria-hidden className="size-6 fill-[#5a6b94] text-[#5a6b94]" />
            <p className="font-semibold">{count} Traveller{count === 1 ? '' : 's'}</p>
          </div>
        </header>

        <div className="mt-6 grid items-start gap-4 lg:grid-cols-[25.75rem_minmax(0,1fr)]">
          <aside className="order-last space-y-3 lg:order-none">
            <section className="card bg-white">
              <div className="p-6">
                <h2 className="text-xl font-bold text-[#1f45c4]">Flight Details</h2>
                <div className="mt-5 flex items-center gap-4">
                  <span className="grid h-13 w-17 shrink-0 place-items-center rounded-lg bg-[#1b2f8f] px-1 text-center text-xs font-bold text-white">{flight.airline}</span>
                  <p className="mr-auto text-lg font-semibold text-navy">{flight.airline} {flight.number}</p>
                  {flight.status && <span className="rounded-full bg-[#dcf5e7] px-4 py-2 text-sm font-semibold text-[#15803d]">{flight.status}</span>}
                </div>
                <div className="mt-6 flex items-center justify-between gap-2 text-[#3d4d73]">
                  <p><span className="block text-xl font-bold text-navy">{flight.depart}</span>{flight.from}</p>
                  <p className="flex-1 text-center text-sm"><Plane aria-hidden className="mx-auto size-7 rotate-45 fill-[#6b7a9f] text-[#6b7a9f]" />{flight.duration}</p>
                  <p className="text-right"><span className="block text-xl font-bold text-navy">{flight.arrive}</span>{flight.to}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-t border-[#e8ecf6] p-6">
                <User aria-hidden className="size-7 shrink-0 text-navy" />
                <div className="mr-auto min-w-0">
                  <h3 className="font-bold text-navy">Traveller{count === 1 ? '' : 's'}</h3>
                  <ol className="mt-1 text-sm text-[#3d4d73]">{view.travellers.map((name, index) => <li key={index}>{index + 1}. {name}</li>)}</ol>
                </div>
                {view.editTo && <Link to={view.editTo} className="flex items-center gap-1.5 text-sm font-semibold text-[#2563d9]"><Pencil aria-hidden className="size-4" /> Edit</Link>}
              </div>
            </section>
            <section className="card bg-white p-4">
              <h2 className="px-2 pt-2 text-xl font-bold text-navy">Fare Summary</h2>
              <dl className="mt-4 space-y-2 px-2 text-[0.9375rem]">
                {rows.map(([label, amount]) => (
                  <div key={label} className="flex justify-between gap-3 text-[#3d4d73]"><dt>{label}</dt><dd className="font-semibold text-navy">{inr(amount)}</dd></div>
                ))}
              </dl>
              <p className="mt-4 flex items-center justify-between rounded-xl bg-[#e0f0fb] px-3 py-3 font-bold text-navy">Total Amount <span className="text-2xl">{inr(total)}</span></p>
              <div className="mt-4 flex items-center gap-4 rounded-xl bg-[#e9eefb] p-4">
                <ShieldCheck aria-hidden className="size-9 shrink-0 fill-[#2f9e55] text-white" />
                <p className="text-xs text-[#3d4d73]"><span className="block text-sm font-bold text-navy">Secure & Safe Booking</span>Your information is 100% secure with us.</p>
              </div>
            </section>
          </aside>

          <div className="min-w-0 space-y-4">
            {tabs}
            <SeatCabin selected={seats} onToggle={onToggle} price={price ? inr(price) : undefined} />
            {note && <p className="text-xs text-muted">{note}</p>}
            <section className="card flex flex-wrap items-center gap-x-8 gap-y-4 bg-white p-5">
              <div className="flex items-center gap-4">
                <Armchair aria-hidden className="size-10 text-[#4a8cf5]" />
                <p className="text-sm text-[#3d4d73]">Selected Seat<span className="block text-2xl font-bold text-navy">{seats.join(', ') || '—'}</span></p>
              </div>
              <p role="status" className={cn('flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold', seats.length === count ? 'bg-[#e6f7e9] text-[#15803d]' : 'bg-[#eef1f8] text-[#3d4d73]')}>
                <CircleCheck aria-hidden className="size-5" />
                {seats.length === count ? 'Seat Selected Successfully!' : `Select ${count - seats.length} more seat${count - seats.length === 1 ? '' : 's'}`}
              </p>
              {price && <p className="text-sm text-[#3d4d73]">Seat Fare<span className="block text-2xl font-bold text-navy">{inr(seats.length * price)}</span></p>}
              <div className="ml-auto flex w-full flex-wrap items-center justify-end gap-4 sm:w-auto">
                <button type="button" onClick={onSkip} className="text-sm font-semibold text-[#2563d9]">Skip</button>
                <button type="button" disabled={seats.length !== count} onClick={onContinue} className="flex h-14 items-center justify-center gap-3 rounded-xl bg-navy px-8 font-semibold text-white disabled:opacity-45">
                  {action} <ArrowRight aria-hidden className="size-5" />
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
