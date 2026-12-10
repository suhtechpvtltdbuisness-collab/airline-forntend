const COLOURS = ['bg-[#3d68b0]', 'bg-brand', 'bg-[#9a6200]', 'bg-navy']

/**
 * The biller's mark for the top left of the success and receipt screens. Billers do not send a logo,
 * so it is their initials on a fixed colour, with the biller name beside it.
 */
export default function BillerLogo({ name }: { name: string }) {
  const initials = name.split(/\s+/).filter((word) => /^[A-Za-z0-9]/.test(word)).slice(0, 2).map((word) => word[0].toUpperCase()).join('')
  const colour = COLOURS[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % COLOURS.length]
  return (
    <span className="flex min-w-0 items-center gap-2 bg-white" aria-label={`${name} logo`}>
      <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${colour}`}>{initials || '₹'}</span>
      <span className="truncate text-sm font-semibold text-navy">{name}</span>
    </span>
  )
}
