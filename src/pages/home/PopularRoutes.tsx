import { Bus, Plane } from 'lucide-react'
import { Link } from 'react-router-dom'
import { routes } from '../../data/home'
import Section from './Section'

export default function PopularRoutes() {
  return (
    <Section title="Popular travel routes" className="py-12">
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {routes.map(({ label, to }) => {
          const [origin, destination] = label.split(' → ')
          const Icon = to === '/flights' ? Plane : Bus
          return (
            <Link key={label} to={to} aria-label={`Explore ${origin} to ${destination}`}
              className="route flex h-24 items-center gap-4 px-5 text-sm font-semibold sm:px-6">
              <span className="text-navy">{origin}</span>
              <span className="relative h-10 min-w-12 flex-1">
                <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-brand/35" />
                <span className="route-vehicle absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white">
                  {/* The plane glyph points up and right, so turn it to face the destination. */}
                  <Icon className={`size-5 ${Icon === Plane ? 'rotate-45' : ''}`} />
                </span>
              </span>
              <span className="text-navy">{destination}</span>
              <span className="route-cta ml-2 hidden rounded-full px-4 py-2 text-brand sm:block">Explore →</span>
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
