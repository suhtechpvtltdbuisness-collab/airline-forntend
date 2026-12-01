import { benefits } from '../../data/home'
import Section from './Section'

export default function Benefits() {
  return (
    <Section title="A simpler way to travel. A smarter way to pay." className="pt-19 pb-17">
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon, title, text }) => (
          <article key={title} className="min-h-41 card card-lift bg-soft p-6 pt-5">
            <span aria-hidden className="block text-2xl font-bold text-brand">{icon}</span>
            <h3 className="mt-2 text-sm font-semibold text-navy">{title}</h3>
            <p className="mt-4 text-xs/[1.0625rem] text-muted">{text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
