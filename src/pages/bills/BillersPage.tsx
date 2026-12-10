import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import type { BillerRow, Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BrandMark from './BrandMark'
import ServiceShell from './ServiceShell'
import Choice from './Choice'
import Select from './Select'
import { labelOf } from './serviceCatalog'

type By = 'category' | 'name'

/** Bharat Connect "Selection of Biller": by biller category, or by biller name. */
export default function BillersPage() {
  const { service = '' } = useParams()
  const { search } = useLocation()
  const navigate = useNavigate()
  const [by, setBy] = useState<By>('category')
  const [query, setQuery] = useState('')
  const categories = useApi<Category[]>('/b2c/bills/categories').data
  const name = categories?.find((c) => c.id === service)?.name ?? 'Bill'
  const { data, error } = useApi<BillerRow[]>(`/b2c/bills/billers?category=${encodeURIComponent(service)}`)
  const shown = data?.filter((b) => by === 'category' || b.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <ServiceShell service={service} crumbs={[{ label: labelOf(service, name) }]}>
      <Card step="01" title="Bharat Connect Billers" subtitle="Select your biller from the category, or search by the biller name." aside={<BrandMark name="b-mnemonic" />}>
        <div className="space-y-4">
          <Choice<By> legend="Select by" name="by" value={by} onChange={setBy} options={[
            { value: 'category', label: 'Biller Category' },
            { value: 'name', label: 'Biller Name' },
          ]} />
          <Select label="Biller category" value={service} onChange={(event) => navigate(`/recharge/${event.target.value}`)}>
            {!categories && <option value={service}>{name}</option>}
            {categories?.map((c) => <option key={c.id} value={c.id}>{labelOf(c.id, c.name)}</option>)}
          </Select>
          {by === 'name' && (
            <Field label="Biller name" placeholder="Type the biller name" value={query} onChange={(event) => setQuery(event.target.value)} />
          )}
          <LiveStatus loading={!data && !error} error={error} />
          {data && !shown?.length && <p className="text-muted">{data.length ? 'No biller matches this name.' : 'No biller is available in this category yet.'}</p>}
          {Boolean(shown?.length) && (
            <div>
              <p className="mb-2 text-sm font-semibold text-navy">Biller</p>
              <div className="space-y-3">
                {shown!.map((biller) => (
                  <Link key={biller.id} to={`/recharge/${service}/${encodeURIComponent(biller.id)}${search}`} className="card card-lift block bg-white px-5 py-4 font-semibold text-navy">
                    {biller.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </ServiceShell>
  )
}
