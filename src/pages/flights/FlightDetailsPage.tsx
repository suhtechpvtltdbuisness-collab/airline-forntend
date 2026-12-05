import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import FlightCard from './FlightCard'
import FlightLayout from './FlightLayout'
import { useTrip } from './useTrip'

export default function FlightDetailsPage() {
  const { fareTotal, cabins } = useTrip()
  return (
    <FlightLayout title="Your flight, in detail" subtitle="Review your flight and fare conditions before continuing.">
      <FlightCard price={fareTotal} />
      <Card title="Baggage allowance">
        <p className="leading-[1.375rem]">Cabin baggage&nbsp; 7 kg / adult<br />Check-in baggage&nbsp; 15 kg / adult</p>
      </Card>
      <Card title="Fare details & cancellation">
        <p className="leading-[1.375rem]">{cabins} · Standard fare<br />Seat selection and meals may cost extra.</p>
        <p className="my-4 leading-[1.375rem] text-muted">
          Cancellation: airline charges apply. The exact refundable amount is shown before you confirm cancellation. No-show and change fees follow the airline’s fare rules.
        </p>
        <Button to="/flights/travellers">Continue to Traveller Details</Button>
      </Card>
    </FlightLayout>
  )
}
