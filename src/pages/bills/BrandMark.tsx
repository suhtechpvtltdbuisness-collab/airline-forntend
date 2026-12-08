// The logos are built into the code, so they cannot fail to load on their own. The sound stays a file.
const files: Record<string, string> = {
  ...import.meta.glob<string>('../../assets/bbps/*.{png,svg}', { eager: true, query: '?inline', import: 'default' }),
  ...import.meta.glob<string>('../../assets/bbps/*.mp3', { eager: true, query: '?url', import: 'default' }),
}

const find = (name: string) => Object.entries(files).find(([path]) => path.split('/').pop()?.startsWith(`${name}.`))?.[1]

const labels = { 'b-mnemonic': 'B', 'bharat-connect': 'Bharat Connect', 'b-assured': 'B Assured' }

/** An official Bharat Connect logo, always 35px high on white. Shows its name until the file is added. */
export default function BrandMark({ name }: { name: keyof typeof labels }) {
  const src = find(name)
  return (
    <span className="inline-flex h-[35px] shrink-0 items-center bg-white">
      {src
        ? <img src={src} alt={labels[name]} className="h-[35px] w-auto" />
        : <span title="Official logo file not added yet" className="flex h-[35px] items-center border border-dashed border-muted px-2 text-xs font-semibold text-muted">{labels[name]} logo</span>}
    </span>
  )
}

/** The success sound, if its file has been added. Browsers may block it without a recent click. */
export function playAssured() {
  const src = Object.entries(files).find(([path]) => path.endsWith('b-assured.mp3'))?.[1]
  if (src) new Audio(src).play().catch(() => {})
}
