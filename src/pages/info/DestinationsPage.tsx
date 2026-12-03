import Button from '../../components/ui/Button'
import DestinationCard from '../../components/ui/DestinationCard'
import { useDestinations } from '../../lib/content'
import SupportLayout from '../support/SupportLayout'

export default function DestinationsPage() {
  const destinations = useDestinations()
  return (
    <SupportLayout title="Explore India, your way" subtitle="Six places. Countless reasons to get going.">
      <div className="grid gap-x-10 gap-y-8 bg-white p-2 sm:grid-cols-2 lg:grid-cols-3 lg:pt-28 lg:pb-19">
        {destinations.map((destination) => <DestinationCard key={destination.name} {...destination} className="aspect-[400/279]" />)}
      </div>
      <Button to="/flights">Search Flights</Button>
    </SupportLayout>
  )
}
