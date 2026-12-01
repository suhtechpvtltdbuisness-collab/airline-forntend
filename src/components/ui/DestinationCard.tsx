import { MapPin } from 'lucide-react'

export default function DestinationCard({ name, image, className = 'aspect-[416/280]' }: { name: string; image: string; className?: string }) {
  return (
    <figure className={`card card-lift relative overflow-hidden ${className}`}>
      <img src={image} alt={name} loading="lazy" className="size-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-black/50 px-6 pt-10 pb-6 text-xl font-semibold text-white">
        <MapPin className="text-sun" /> {name}
      </figcaption>
    </figure>
  )
}
