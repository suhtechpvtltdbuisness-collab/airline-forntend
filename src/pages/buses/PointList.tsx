import type { boardingPoints } from '../../data/buses'

interface Props {
  name: string
  points: typeof boardingPoints
  selected: number
  onSelect: (index: number) => void
}

export default function PointList({ name, points, selected, onSelect }: Props) {
  return (
    <div className="leading-[1.375rem]">
      {points.map((point, index) => (
        <label key={point.name} className="flex items-start gap-1.5">
          <input type="radio" name={name} checked={selected === index} onChange={() => onSelect(index)} className="mt-1" />
          <span>{point.time} · {point.name}<span className="block">{point.note}</span></span>
        </label>
      ))}
    </div>
  )
}
