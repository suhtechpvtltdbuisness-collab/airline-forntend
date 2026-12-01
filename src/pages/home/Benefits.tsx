import type { CSSProperties } from 'react'
import { benefits } from '../../data/home'
import { reset, track } from '../../utils/tilt'
import Section from './Section'

// One accent per card: [light, dark] shades used by the icon block, glow and underline.
const accents = [
  ['#3b9bff', '#0b57c9'],
  ['#2fc45a', '#00742a'],
  ['#ffbe3d', '#e06f00'],
  ['#ff6b8b', '#c9184a'],
]

export default function Benefits() {
  return (
    <Section title="A simpler way to travel. A smarter way to pay." className="pt-19 pb-17">
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }, index) => (
          <div key={title} onPointerMove={track} onPointerLeave={reset} className="tilt hover:z-10"
            style={{ '--from': accents[index][0], '--to': accents[index][1] } as CSSProperties}>
            <article className="tilt-body benefit relative h-full min-h-52 border border-line p-6">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                <Icon className="benefit-mark absolute -right-5 -bottom-5 size-32 text-(--to) opacity-[0.07]" />
                <div className="tilt-glare benefit-glow absolute inset-0" />
              </div>
              <span className="benefit-icon relative grid size-14 place-items-center rounded-2xl text-white">
                <Icon className="size-7" />
              </span>
              <h3 className="relative mt-5 text-base font-semibold text-navy">{title}</h3>
              <span className="benefit-line relative mt-2 block h-1 w-8 rounded-full" />
              <p className="relative mt-3 text-xs/[1.0625rem] text-muted">{text}</p>
            </article>
          </div>
        ))}
      </div>
    </Section>
  )
}
