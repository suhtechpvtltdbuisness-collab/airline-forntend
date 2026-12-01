import Card from '../../components/ui/Card'
import FareSummary from '../../components/ui/FareSummary'
import SupportCard from '../../components/ui/SupportCard'

export default function BusSidebar() {
  return (
    <>
      <Card title="Your bus journey">
        <p className="text-xl font-semibold text-navy">Delhi → Jaipur</p>
        <p className="mt-4 leading-[1.375rem] text-muted">
          05 Dec 2026 · 1 Passenger<br />Zingbus · AC Sleeper<br />22:00 → 04:00 (+1 day)<br />6h · 06 Dec arrival
        </p>
      </Card>
      <FareSummary rows={[['Seat fare', 899], ['Taxes & fees', 45], ['Discount', 0]]} />
      <SupportCard title="Travel with confidence" text="Your boarding point, seat and contact information are reviewed before payment." />
    </>
  )
}
