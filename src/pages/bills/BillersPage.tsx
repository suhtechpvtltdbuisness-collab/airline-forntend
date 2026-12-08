import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import type { BillerRow, Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BillLayout from './BillLayout'

export default function BillersPage() {
  const { service = '' } = useParams()
  const { search } = useLocation()
  const [query, setQuery] = useState('')
  const name = useApi<Category[]>('/b2c/bills/categories').data?.find((c) => c.id === service)?.name ?? 'Bill'
  const { data, error } = useApi<BillerRow[]>(`/b2c/bills/billers?category=${encodeURIComponent(service)}`)
  const shown = data?.filter((b) => b.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <BillLayout title={`${name} billers`} subtitle="Select the provider printed on your bill." crumbs={[{ label: name }]}>
      <Card title="Choose your biller">
        <div className="space-y-3">
          <Field label="Search billers" placeholder="Search by name" value={query} onChange={(event) => setQuery(event.target.value)} />
          <LiveStatus loading={!data && !error} error={error} />
          {data && !shown?.length && <p className="text-muted">{data.length ? 'No biller matches your search.' : 'No biller is available in this category yet.'}</p>}
          {shown?.map((biller) => (
            <Link key={biller.id} to={`/recharge/${service}/${encodeURIComponent(biller.id)}${search}`} className="card card-lift block bg-white px-5 py-4 font-semibold text-navy">
              {biller.name}
            </Link>
          ))}
        </div>
      </Card>
    </BillLayout>
  )
}
