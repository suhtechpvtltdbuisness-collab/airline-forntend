// The logos are built into the code, so they cannot fail to load on their own. The sound stays a file.
const files: Record<string, string> = {
  ...import.meta.glob<string>('../../assets/bbps/*.{png,svg}', { eager: true, query: '?inline', import: 'default' }),
  ...import.meta.glob<string>('../../assets/bbps/*.mp3', { eager: true, query: '?url', import: 'default' }),
}

const find = (name: string) => Object.entries(files).find(([path]) => path.split('/').pop()?.startsWith(`${name}.`))?.[1]

/** The logo file as a data URL, for drawing it elsewhere such as the receipt PDF. */
export const logoSrc = (name: 'b-mnemonic' | 'bharat-connect' | 'b-assured') => find(name)

const labels = { 'b-mnemonic': 'B', 'bharat-connect': 'Bharat Connect', 'b-assured': 'B Assured' }

// Sizes set by Bharat Connect: the logo is 83 x 30 px and B Assured 130 x 120 px on every screen.
// The SVG files are cropped to their artwork, so the drawing fills these boxes.
const sizes = { 'b-mnemonic': 'h-10 w-[22px]', 'bharat-connect': 'h-[30px] w-[83px]', 'b-assured': 'h-[120px] w-[130px]' }

/** An official Bharat Connect logo at its fixed size, on white. Shows its name until the file is added. */
export default function BrandMark({ name, small = false }: { name: keyof typeof labels; small?: boolean }) {
  const src = find(name)
  // small: B Assured at 50% (65 x 60 px), same shape, for the confirmation card.
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-white ${small && name === 'b-assured' ? 'h-[60px] w-[65px]' : sizes[name]}`}>
      {src
        ? <img src={src} alt={labels[name]} width={name === 'b-assured' ? 130 : name === 'bharat-connect' ? 83 : 22} height={name === 'b-assured' ? 120 : name === 'bharat-connect' ? 30 : 40} className="size-full object-contain" />
        : <span title="Official logo file not added yet" className="flex size-full items-center justify-center border border-dashed border-muted text-[10px] font-semibold text-muted">{labels[name]}</span>}
    </span>
  )
}

/**
 * Plays the Bharat Connect sonic identity (MOGO). Resolves false when the browser blocks it, which
 * happens on a page opened without a click, such as the return from the payment gateway.
 */
export function playAssured(): Promise<boolean> {
  const src = Object.entries(files).find(([path]) => path.endsWith('b-assured.mp3'))?.[1]
  return src ? new Audio(src).play().then(() => true, () => false) : Promise.resolve(false)
}
