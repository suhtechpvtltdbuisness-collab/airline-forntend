import Card from '../../components/ui/Card'
import FareSummary from '../../components/ui/FareSummary'
import SupportCard from '../../components/ui/SupportCard'
import { useTrip } from './useTrip'

export default function FlightSidebar() {
  const { label, fare, cabins, seats, seatFee } = useTrip()
  const [base, taxes, fee] = fare
  return (
    <>
      <Card title="Your journey">
        <p className="text-xl font-semibold text-navy">New Delhi → Mumbai</p>
        <p className="mt-4 leading-[1.375rem] text-muted">Sat, 05 Dec 2026 · {label}<br />1 Adult · {cabins}</p>
        <p className="mt-4 leading-[1.375rem]">IndiGo · 6E 2031<br />08:00 DEL → 10:10 BOM<br />2h 10m · Non-stop</p>
      </Card>
      <FareSummary note={cabins} rows={[['Base fare', base], ['Taxes & airline fees', taxes], ['Convenience fee', fee], ...(seatFee ? [[`Seat ${seats.join(', ')}`, seatFee] as [string, number]] : []), ['Discount', 0]]} />
      <SupportCard title="Here when you need us" text="Need a hand with your booking?" />
    </>
  )
}
