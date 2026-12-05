import { useCallback, useEffect, useState, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'
import { adminClient, errorText, query, type Page } from '../../lib/api'
import { cn } from '../../utils/format'
import { restrict } from '../../utils/input'

export const fmtDate = (value?: unknown) => (typeof value === 'string' && value ? new Date(value).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—')

const tones: Record<string, string> = {
  ACTIVE: 'bg-green-100 text-green-800', APPROVED: 'bg-green-100 text-green-800',
  PENDING: 'bg-amber-100 text-amber-800', PENDING_APPROVAL: 'bg-amber-100 text-amber-800', UNDER_REVIEW: 'bg-blue-100 text-blue-800',
  BLOCKED: 'bg-red-100 text-red-800', REJECTED: 'bg-red-100 text-red-800', SUSPENDED: 'bg-red-100 text-red-800', DISABLED: 'bg-red-100 text-red-800',
}
export const Badge = ({ value }: { value?: unknown }) => (
  <span className={cn('inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold', tones[String(value)] ?? 'bg-slate-100 text-slate-700')}>{String(value ?? '—').replaceAll('_', ' ')}</span>
)

const buttons = {
  primary: 'bg-navy text-white hover:bg-navy/90',
  sun: 'bg-sun text-ink hover:brightness-95',
  ghost: 'border border-line bg-white text-navy hover:bg-soft',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}
export function Btn({ variant = 'primary', className, ...props }: { variant?: keyof typeof buttons } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn('inline-flex h-9 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap transition disabled:opacity-50', buttons[variant], className)} {...props} />
}

export function Input({ label, className, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn('block text-sm font-medium text-navy', className)}>
      {label}
      <input className="mt-1 block h-10 w-full rounded-lg border border-line bg-white px-3 text-sm font-normal text-ink outline-none focus:border-navy" {...(props.name === 'name' ? props : restrict(props))} />
    </label>
  )
}

export function Select({ label, options, className, ...props }: { label: string; options: (string | { value: string; label: string })[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={cn('block text-sm font-medium text-navy', className)}>
      {label}
      <select className="mt-1 block h-10 w-full rounded-lg border border-line bg-white px-2 text-sm font-normal text-ink outline-none focus:border-navy" {...props}>
        {options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}

export const Notice = ({ kind = 'error', children }: { kind?: 'error' | 'ok'; children: ReactNode }) => (
  <p role={kind === 'error' ? 'alert' : 'status'} className={cn('rounded-lg px-3 py-2 text-sm font-medium', kind === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-800')}>{children}</p>
)

export function Panel({ title, actions, children }: { title?: ReactNode; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      {(title || actions) && <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold text-navy">{title}</h2><div className="flex gap-2">{actions}</div></div>}
      {children}
    </section>
  )
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal aria-label={title} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold text-navy">{title}</h2><button type="button" aria-label="Close" onClick={onClose} className="text-2xl leading-none text-muted">×</button></div>
        {children}
      </div>
    </div>
  )
}

export interface Column<T> { label: string; render: (row: T) => ReactNode }
export function Table<T extends { id: string }>({ columns, rows, loading, onRowClick }: { columns: Column<T>[]; rows: T[]; loading?: boolean; onRowClick?: (row: T) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b border-line text-xs tracking-wide text-muted uppercase">{columns.map((c) => <th key={c.label} className="px-3 py-2 font-semibold">{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} onClick={() => onRowClick?.(row)} className={cn('border-b border-line/60', onRowClick && 'cursor-pointer hover:bg-soft')}>
              {columns.map((c) => <td key={c.label} className="px-3 py-2.5 align-middle">{c.render(row)}</td>)}
            </tr>
          ))}
          {!rows.length && <tr><td colSpan={columns.length} className="px-3 py-10 text-center text-muted">{loading ? 'Loading…' : 'Nothing to show yet.'}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export function Pager({ meta, onPage }: { meta: Page | null; onPage: (page: number) => void }) {
  if (!meta || meta.totalPages <= 1) return meta ? <p className="mt-3 text-xs text-muted">{meta.total} total</p> : null
  return (
    <div className="mt-3 flex items-center justify-between text-sm">
      <span className="text-muted">{meta.total} total · page {meta.page} of {meta.totalPages}</span>
      <div className="flex gap-2"><Btn variant="ghost" disabled={meta.page <= 1} onClick={() => onPage(meta.page - 1)}>Previous</Btn><Btn variant="ghost" disabled={meta.page >= meta.totalPages} onClick={() => onPage(meta.page + 1)}>Next</Btn></div>
    </div>
  )
}

/** Loads a paginated admin list; changing params reloads it. */
export function useList<T>(path: string, params: Record<string, string | number | undefined> = {}) {
  const [rows, setRows] = useState<T[]>([])
  const [meta, setMeta] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const key = path + query(params)
  const reload = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await adminClient.full<T[]>(key, { auth: true })
      setRows(res.data)
      setMeta(res.meta)
    } catch (e) { setError(errorText(e)) } finally { setLoading(false) }
  }, [key])
  useEffect(() => { void reload() }, [reload])
  return { rows, meta, loading, error, reload }
}

/** Runs an admin action, tracking busy and error state for the form that triggered it. */
export function useAction() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const run = async <T,>(action: () => Promise<T>): Promise<T | undefined> => {
    setBusy(true)
    setError('')
    try { return await action() } catch (e) { setError(errorText(e)) } finally { setBusy(false) }
  }
  return { busy, error, run, clear: () => setError('') }
}

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>
}

export const fullName = (row: { firstName?: unknown; lastName?: unknown; name?: unknown }) => [row.firstName, row.lastName].filter(Boolean).join(' ') || String(row.name ?? '—')
