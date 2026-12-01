import type { ReactNode } from 'react'
import Card from '../../components/ui/Card'
import { buses } from '../../data/buses'
import { inr } from '../../utils/format'

export default function BusCard({ bus = buses[0], children }: { bus?: (typeof buses)[number]; children?: ReactNode }) {
  return (
    <Card lift title={`${bus.operator} · AC Sleeper`}>
      <p className="flex flex-wrap gap-x-5 text-xl font-semibold text-navy">
        <span>Delhi&nbsp; {bus.depart}</span>
        <span aria-hidden>────→</span>
        <span>Jaipur&nbsp; {bus.arrive} (+1)</span>
      </p>
      <p className="mt-4 text-muted">6h journey · 24 seats available · 4.5/5 rating</p>
      <p className="mt-4 text-xs text-muted">Charging point · Water bottle · Live tracking</p>
      <p className="mt-4 text-xl font-semibold text-brand">{inr(bus.price)} / seat · Taxes extra</p>
      {children}
    </Card>
  )
}
