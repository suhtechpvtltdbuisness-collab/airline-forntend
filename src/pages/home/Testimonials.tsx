import { testimonials } from '../../data/home'
import Section from './Section'

export default function Testimonials() {
  return (
    <Section title="Good journeys. Happy customers." className="bg-soft pt-10 pb-10">
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {testimonials.map(({ quote, author }) => (
          <figure key={author} className="flex min-h-51 flex-col card card-lift bg-white p-6">
            <span aria-label="5 out of 5 stars" className="text-xl text-forest">★★★★★</span>
            <blockquote className="mt-3 leading-[1.375rem]">“{quote}”</blockquote>
            <figcaption className="mt-auto pt-4 text-sm font-semibold text-muted">{author}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
