import { Check, ChevronDown } from 'lucide-react'
import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import BrandMark from './BrandMark'
import QuickMenu from './QuickMenu'
import { SERVICES, ServiceIcon, labelOf } from './serviceCatalog'

// The services in the top strip, most used first. The open one is added if it is not here.
const STRIP = ['mobile-prepaid', 'postpaid', 'landline', 'dth', 'fastag', 'broadband', 'water', 'cable-tv', 'electricity', 'gas', 'credit-card', 'loan-repayment', 'echallan']

/** A column that scrolls by itself on large screens. The side padding keeps card shadows from being cut. */
export const panel = 'lg:-mx-1 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:px-1 lg:pb-2'

export default function ServiceShell({ service, crumbs, children }: { service: string; crumbs: { label: string; to?: string }[]; children: ReactNode }) {
  const categories = useApi<Category[]>('/b2c/bills/categories').data
  const all = categories?.map((c) => ({ id: c.id, name: labelOf(c.id, c.name) })) ?? Object.keys(SERVICES).map((id) => ({ id, name: labelOf(id) }))
  const strip = STRIP.includes(service) || !service ? STRIP : [service, ...STRIP]
  const [expanded, setExpanded] = useState(false)
  // "View all" opens every category in place of the strip.
  const tiles = expanded ? all.map((c) => c.id) : strip

  // On large screens the columns fill the rest of the window and each scrolls on its own,
  // so the page itself stays still. The height is worked out from where the columns start.
  const columns = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  useLayoutEffect(() => {
    const el = columns.current
    if (!el) return
    const wide = window.matchMedia('(min-width: 1024px)')
    const fit = () => setHeight(wide.matches ? Math.max(384, Math.floor(window.innerHeight - el.getBoundingClientRect().top - window.scrollY - 16)) : undefined)
    fit()
    const watch = new ResizeObserver(fit)
    if (el.previousElementSibling) watch.observe(el.previousElementSibling)
    window.addEventListener('resize', fit)
    return () => { watch.disconnect(); window.removeEventListener('resize', fit) }
  }, [])

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[90rem] px-4 pt-8 pb-15 lg:px-18 lg:pb-4">
        <div className="mb-5 flex items-start justify-between gap-4">
          <nav className="flex flex-wrap gap-2 text-xs font-medium text-muted uppercase">
            {[{ label: 'Home', to: '/' }, { label: 'Recharge & Bills', to: '/recharge' }, ...crumbs].map(({ label, to }, index) => (
              <Fragment key={label}>
                {index > 0 && <span>/</span>}
                {to ? <Link to={to}>{label}</Link> : <span>{label}</span>}
              </Fragment>
            ))}
          </nav>
          {/* Brand rule: the Bharat Connect logo at the top right of the page, on white. */}
          <span className="shrink-0 bg-white"><BrandMark name="bharat-connect" /></span>
        </div>

        <section className="rounded-3xl bg-navy p-5 text-white sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-sun uppercase">Bill Payment Services</p>
              <h1 className="mt-2 text-2xl font-bold md:text-[1.75rem]">Choose a service</h1>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="service-tiles"
                className="flex h-11 items-center gap-1.5 rounded-xl border border-white/25 px-4 text-sm font-semibold hover:bg-white/10">
                {expanded ? 'Show less' : 'View all'} <ChevronDown aria-hidden className={cn('size-4 transition', expanded && 'rotate-180')} />
              </button>
            </div>
          </div>
          <div id="service-tiles" className={cn('-mx-1 mt-6 gap-3 px-1 pt-1 pb-2', expanded ? 'grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))]' : 'flex overflow-x-auto')}>
            {tiles.map((id) => {
              const active = id === service
              return (
                <Link key={id} to={`/recharge/${id}`} aria-current={active ? 'page' : undefined}
                  className={cn('relative flex shrink-0 flex-col', !expanded && 'w-28', ' items-center gap-2 rounded-2xl bg-white px-2 pt-4 pb-3 text-center text-navy transition hover:-translate-y-0.5', active && 'ring-[3px] ring-sun')}>
                  {active && <span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-brand text-white"><Check aria-hidden className="size-3" strokeWidth={3} /></span>}
                  <ServiceIcon id={id} small />
                  <span className="text-xs leading-4 font-semibold">{labelOf(id)}</span>
                </Link>
              )
            })}
          </div>
        </section>

        <div ref={columns} style={{ height }} className="mt-6 grid items-start gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div className={panel}><QuickMenu /></div>
          <div className={cn(panel, 'min-w-0 space-y-4')}>{children}</div>
        </div>
      </div>
    </div>
  )
}
