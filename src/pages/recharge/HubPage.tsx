import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import type { Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import BillLayout from '../bills/BillLayout'
import BrandMark from '../bills/BrandMark'
import { GROUPS, ServiceIcon, labelOf } from '../bills/serviceCatalog'

export default function HubPage() {
  const { data, error } = useApi<Category[]>('/b2c/bills/categories')
  const [query, setQuery] = useState('')

  const listed = new Set(GROUPS.flatMap((group) => group.ids))
  const sections = (data ? [
    ...GROUPS.map(({ title, ids }) => ({ title, items: ids.flatMap((id) => data.filter((c) => c.id === id)) })),
    { title: 'More services', items: data.filter((c) => !listed.has(c.id)) },
  ] : []).map((section) => ({
    ...section,
    items: section.items.filter((c) => labelOf(c.id, c.name).toLowerCase().includes(query.trim().toLowerCase())),
  })).filter((section) => section.items.length)

  return (
    <BillLayout screen="Bill Categories" title="Recharge & pay bills in seconds" subtitle="Your everyday essentials, all in one convenient place.">
      <Card>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-1">
            <BrandMark name="b-mnemonic" />
            <span className="text-xs font-semibold text-navy">Bill Payment</span>
          </div>
          <h2 className="text-xl/7 font-semibold text-navy">All Bharat Connect categories</h2>
        </div>
        <label className="mt-4 flex items-center gap-3 rounded-2xl border border-[#e3e9f7] bg-[#f4f7ff] px-5 py-3.5 focus-within:border-brand">
          <Search aria-hidden className="size-5 text-muted" />
          <input
            aria-label="Search services"
            placeholder="Search for a service, like electricity or DTH"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent font-semibold text-navy outline-none placeholder:font-normal"
          />
        </label>
        <LiveStatus loading={!data && !error} error={error} />
      </Card>

      {data && !sections.length && <p className="px-1 text-muted">No service matches your search.</p>}
      {sections.map(({ title, items }) => (
        <Card key={title} title={title}>
          <div className="grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-4 lg:grid-cols-5">
            {items.map(({ id, name, billerCount }) => (
              <Link key={id} to={`/recharge/${id}`} className="group flex flex-col items-center gap-2.5 text-center">
                <ServiceIcon id={id} className="size-16 transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1 motion-reduce:transition-none" />
                <span className={cn('text-sm leading-4 font-semibold', billerCount ? 'text-navy' : 'text-muted')}>{labelOf(id, name)}</span>
              </Link>
            ))}
          </div>
        </Card>
      ))}
    </BillLayout>
  )
}
