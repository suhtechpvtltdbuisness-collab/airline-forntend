/** The "OR" between two ways of doing the same thing, as in the Bharat Connect sample screens. */
export default function OrDivider() {
  return (
    <div className="flex items-center gap-3 text-xs font-semibold text-muted" role="separator">
      <span className="h-px flex-1 bg-line" />OR<span className="h-px flex-1 bg-line" />
    </div>
  )
}
