const COLOURS = ['bg-[#3d68b0]', 'bg-brand', 'bg-[#9a6200]', 'bg-navy']

// The billers' own logos, named by biller ID (see assets/billers/README.md).
const files = import.meta.glob<string>('../../assets/billers/*.{png,svg,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })

/** The biller's logo file, if it has been added, for drawing it elsewhere such as the receipt PDF. */
export const billerLogoSrc = (id: string) =>
  id ? Object.entries(files).find(([path]) => path.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase() === id.toLowerCase())?.[1] : undefined

/**
 * The biller's mark for the top left of the success and receipt screens (brand rule: biller logo
 * on the left, B Assured on the right, on white). The real logo, 40 px high, when its file is added;
 * until then the biller's initials on a fixed colour. The biller name sits beside it either way.
 */
export default function BillerLogo({ id, name }: { id: string; name: string }) {
  const src = billerLogoSrc(id)
  const initials = name.split(/\s+/).filter((word) => /^[A-Za-z0-9]/.test(word)).slice(0, 2).map((word) => word[0].toUpperCase()).join('')
  const colour = COLOURS[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % COLOURS.length]
  return (
    <span className="flex min-w-0 items-center gap-2 bg-white">
      {src
        ? <img src={src} alt={`${name} logo`} className="h-10 w-auto max-w-40 shrink-0 object-contain" />
        : <span aria-hidden title="Biller logo file not added yet" className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white ${colour}`}>{initials || '₹'}</span>}
      <span className="truncate text-sm font-semibold text-navy">{name}</span>
    </span>
  )
}
