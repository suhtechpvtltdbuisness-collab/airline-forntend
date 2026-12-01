import { Quote, Star } from 'lucide-react'
import type { CSSProperties } from 'react'
import { testimonials } from '../../data/home'
import { reset, track } from '../../utils/tilt'
import Section from './Section'

// [light, dark] accent for each customer, in the order of the data.
const accents = [
  ['#2fc45a', '#00742a'],
  ['#3b9bff', '#0b57c9'],
  ['#ff8a3d', '#c2410c'],
]

export default function Testimonials() {
  return (
    <Section title="Good journeys. Happy customers." className="bg-soft pt-10 pb-14">
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {testimonials.map(({ quote, author }, index) => {
          const [name, city] = author.split(' · ')
          return (
            <div key={author} onPointerMove={track} onPointerLeave={reset} className="tilt hover:z-10"
              style={{ '--from': accents[index][0], '--to': accents[index][1] } as CSSProperties}>
              <figure className="tilt-body review relative flex h-full min-h-60 flex-col border border-line p-6">
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                  <span className="review-bar absolute inset-x-0 top-0 h-1.5" />
                  <Quote className="review-mark absolute top-5 right-5 size-16 fill-current text-(--from) opacity-15" />
                  <div className="tilt-glare review-glow absolute inset-0" />
                </div>
                <span role="img" aria-label="5 out of 5 stars" className="relative flex gap-1">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="review-star size-5 fill-sun text-amber-500" style={{ transitionDelay: `${star * 60}ms` }} />
                  ))}
                </span>
                <blockquote className="relative mt-4 leading-[1.375rem]">“{quote}”</blockquote>
                <figcaption className="relative mt-auto flex items-center gap-3 pt-5">
                  <span aria-hidden className="review-avatar grid size-12 place-items-center rounded-full text-lg font-bold text-white">{name[0]}</span>
                  <span className="text-sm">
                    <span className="block font-semibold text-navy">{name}</span>
                    <span className="block text-xs text-muted">{city}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
