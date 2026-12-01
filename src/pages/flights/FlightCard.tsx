import type { ReactNode } from 'react'
import Card from '../../components/ui/Card'
import { flights } from '../../data/flights'
import type { Flight } from '../../types/booking'
import { inr } from '../../utils/format'

interface Props {
  flight?: Flight
  price?: number
  children?: ReactNode
}

export default function FlightCard({ flight = flights[0], price = flight.price, children }: Props) {
  const stop = (time: string, place: string) => <p className="text-xl/7 font-semibold text-navy">{time}<br />{place}</p>
  return (
    <Card lift title={`${flight.airline} · ${flight.code}`}>
      <div className="flex flex-wrap items-start justify-between gap-4 sm:grid sm:grid-cols-3">
        {stop(flight.depart, 'DEL · New Delhi')}
        <p className="order-last w-full leading-[1.375rem] text-muted sm:order-none sm:w-auto">
          2h 10m <span aria-hidden className="ml-1 whitespace-nowrap">───✈️───</span><br />Non-stop
        </p>
        {stop(flight.arrive, 'BOM · Mumbai')}
      </div>
      <p className="mt-4 text-xs text-muted">Cabin bag 7kg · Check-in bag 15kg · Economy</p>
      <p className="mt-4 text-xl font-semibold text-brand">{inr(price)} / adult · 6 seats left</p>
      {children}
    </Card>
  )
}
