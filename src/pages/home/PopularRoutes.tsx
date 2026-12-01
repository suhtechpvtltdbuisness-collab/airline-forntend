import { Link } from 'react-router-dom'
import { routes } from '../../data/home'
import Section from './Section'

export default function PopularRoutes() {
  return (
    <Section title="Popular travel routes" className="py-12">
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {routes.map(({ label, to }) => (
          <Link key={label} to={to} className="flex h-18 items-center justify-between card card-lift bg-soft pr-12 pl-6 text-sm font-semibold">
            <span className="text-navy">{label}</span>
            <span className="text-brand">Explore →</span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
