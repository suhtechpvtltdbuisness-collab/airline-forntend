import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export interface Crumb {
  label: string
  to?: string
}

export interface PageLayoutProps {
  crumbs?: Crumb[]
  accentCrumbs?: boolean
  title: string
  subtitle: string
  steps?: string[]
  menu?: ReactNode
  /** Shown at the top right, beside the title. */
  titleAside?: ReactNode
  sidebar?: ReactNode
  children: ReactNode
}

export default function PageLayout({ crumbs, accentCrumbs, title, subtitle, steps, menu, titleAside, sidebar, children }: PageLayoutProps) {
  return (
    <div className="bg-soft">
      <div className={cn('mx-auto max-w-[90rem] px-4 lg:px-18', crumbs ? 'pt-10 pb-15' : 'pt-11 pb-18')}>
        {crumbs && (
          <nav className={cn('mb-5 flex flex-wrap text-xs font-medium uppercase', accentCrumbs ? 'gap-1 text-brand' : 'gap-2 text-muted')}>
            {crumbs.map(({ label, to }, index) => (
              <Fragment key={label}>
                {index > 0 && <span>/</span>}
                {to ? <Link to={to}>{label}</Link> : <span>{label}</span>}
              </Fragment>
            ))}
          </nav>
        )}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-3xl font-bold text-navy md:text-[2.5rem]/[3.25rem]">{title}</h1>
            <p className="mt-4 text-muted">{subtitle}</p>
          </div>
          {titleAside}
        </div>
        {steps && (
          <ol className="mt-4 flex min-h-15 items-center gap-4 overflow-x-auto bg-white px-5 text-sm font-semibold whitespace-nowrap text-brand">
            {steps.map((step, index) => (
              <Fragment key={step}>
                {index > 0 && <li aria-hidden>→</li>}
                <li>{step}</li>
              </Fragment>
            ))}
          </ol>
        )}
        <div
          className={cn(
            'mt-4 grid grid-cols-1 items-start gap-4',
            menu ? 'lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:pr-2' : '',
            sidebar ? 'lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:pr-2' : '',
          )}
        >
          {menu}
          <div className="min-w-0 space-y-4">{children}</div>
          {sidebar && <aside className="space-y-4">{sidebar}</aside>}
        </div>
      </div>
    </div>
  )
}
