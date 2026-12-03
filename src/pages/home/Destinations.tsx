import { Link } from 'react-router-dom'
import DestinationCard from '../../components/ui/DestinationCard'
import { useDestinations } from '../../lib/content'
import Section from './Section'

export default function Destinations() {
  const destinations = useDestinations()
  return (
    <Section title="Popular destinations in India" className="relative pt-12 pb-24">
      <Link to="/destinations" className="mt-3 block text-sm font-semibold text-forest md:absolute md:top-14 md:right-[max(9rem,calc(50%-36rem))] md:mt-0">
        View all destinations →
      </Link>
      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-8">
        {destinations.map((destination) => <DestinationCard key={destination.name} {...destination} />)}
      </div>
    </Section>
  )
}
