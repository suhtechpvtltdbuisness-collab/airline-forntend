import { Link } from 'react-router-dom'
import Card from '../../components/ui/Card'
import LiveStatus from '../../components/ui/LiveStatus'
import { mobileService, services } from '../../data/services'
import type { Category } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import BillLayout from '../bills/BillLayout'
import BrandMark from '../bills/BrandMark'

const tile = 'card card-lift flex items-center gap-3 bg-white px-5 py-4'

export default function HubPage() {
  const { data, error } = useApi<Category[]>('/b2c/bills/categories')
  // Mobile recharge first, as it is used the most.
  const tiles = data && [...data].sort((a, b) => Number(b.id === 'mobile-prepaid') - Number(a.id === 'mobile-prepaid'))

  return (
    <BillLayout title="Recharge & pay bills in seconds" subtitle="Your everyday essentials, all in one convenient place.">
      <Card title={<span className="flex items-center gap-3"><BrandMark name="b-mnemonic" /> Bill Payment</span>}>
        <LiveStatus loading={!data && !error} error={error} />
        <div className="grid gap-3 sm:grid-cols-2">
          {tiles?.map(({ id, name, billerCount }) => {
            const recharge = id === 'mobile-prepaid'
            const Icon = recharge ? mobileService.icon : services.find((service) => service.slug === id)?.icon
            return (
              <Link key={id} to={`/recharge/${id}`} className={tile}>
                {Icon && <Icon className="size-7 text-brand" />}
                <span className={cn('font-semibold', billerCount ? 'text-navy' : 'text-muted')}>{recharge ? 'Mobile Recharge' : name}</span>
              </Link>
            )
          })}
        </div>
      </Card>
    </BillLayout>
  )
}
