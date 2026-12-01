import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import AccountLayout from './AccountLayout'

export default function PassengersPage() {
  return (
    <AccountLayout title="Saved Passengers" subtitle="Save details to make your next booking faster.">
      <Card title="Aarav Sharma">
        <p className="mb-4 text-muted">Adult · Male · Born 15 Aug 1994</p>
        <Button variant="outline">Edit Passenger</Button>
      </Card>
      <Button>Add Passenger</Button>
    </AccountLayout>
  )
}
