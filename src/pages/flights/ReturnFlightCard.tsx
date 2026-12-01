import Card from '../../components/ui/Card'
import { inr } from '../../utils/format'
import { useTrip } from './useTrip'

export default function ReturnFlightCard() {
  const { roundTrip, total } = useTrip()
  if (!roundTrip) return null
  return (
    <Card title="Your return flight">
      <p className="leading-[1.375rem] text-muted">
        12 Dec 2026 · IndiGo 6E 2032<br />17:00 BOM → 19:10 DEL · Non-stop<br />1 Adult · Economy · Baggage 7kg / 15kg
      </p>
      <p className="mt-3 text-sm font-semibold text-brand">Round-trip total: {inr(total)}</p>
    </Card>
  )
}
