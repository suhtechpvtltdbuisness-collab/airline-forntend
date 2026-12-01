import { MapPin } from 'lucide-react'
import { reset, track } from '../../utils/tilt'

export default function DestinationCard({ name, image, className = 'aspect-[416/280]' }: { name: string; image: string; className?: string }) {
  return (
    // The wrapper stays flat so the hover area does not shift while the card tilts.
    <div onPointerMove={track} onPointerLeave={reset} className={`tilt relative hover:z-10 ${className}`}>
      <figure className="tilt-body relative size-full">
        <div className="absolute inset-0 overflow-hidden rounded-[1.25rem]">
          <img src={image} alt={name} loading="lazy" className="tilt-image size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent" />
          <div className="tilt-glare absolute inset-0" />
        </div>
        <div className="tilt-frame pointer-events-none absolute inset-3 rounded-2xl border border-white/60" />
        <figcaption className="tilt-label absolute bottom-6 left-6 flex items-center gap-3 text-xl font-semibold text-white [text-shadow:0_0.125rem_0.5rem_rgb(0_0_0/0.6)]">
          <span className="tilt-pin grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur-sm">
            <MapPin className="text-sun" />
          </span>
          {name}
        </figcaption>
      </figure>
    </div>
  )
}
