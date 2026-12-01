import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { boardingPoints, droppingPoints } from '../../data/buses'
import { useBooking } from '../../context/BookingContext'
import BusLayout from './BusLayout'
import PointList from './PointList'

export default function BoardingPage() {
  const { boarding, dropping, update } = useBooking()
  return (
    <BusLayout title="Boarding & dropping points" subtitle="Choose convenient locations for your journey.">
      <Card title="Boarding point · Delhi">
        <PointList name="boarding" points={boardingPoints} selected={boarding} onSelect={(i) => update({ boarding: i })} />
      </Card>
      <Card title="Dropping point · Jaipur">
        <PointList name="dropping" points={droppingPoints} selected={dropping} onSelect={(i) => update({ dropping: i })} />
        <p className="my-4 text-xs text-muted">Please arrive 20 minutes before departure.</p>
        <Button to="/buses/passenger">Continue to Passenger Details</Button>
      </Card>
    </BusLayout>
  )
}
