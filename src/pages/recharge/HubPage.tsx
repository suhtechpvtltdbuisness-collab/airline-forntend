import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { services } from '../../data/services'
import { useApi } from '../../lib/useApi'
import { cn } from '../../utils/format'
import RechargeLayout from './RechargeLayout'

export default function HubPage() {
  // Narrow the list to the categories the server offers, when its answer is recognised.
  const categories = useApi<(string | { id?: string })[]>('/b2c/bills/categories').data
  const ids = categories?.map((item) => (typeof item === 'string' ? item : item.id))
  const offered = services.filter(({ slug }) => slug === 'mobile' || ids?.includes(slug))
  const shown = offered.length > 1 ? offered : services

  return (
    <RechargeLayout title="Recharge & pay bills in seconds" subtitle="Your everyday essentials, all in one convenient place.">
      <Card title="What would you like to pay?">
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map(({ slug, name, blurb, icon: Icon, amber }) => (
            <article key={slug} className="card card-lift bg-white p-6">
              <Icon className={cn('size-10', amber ? 'text-amber-500' : 'text-brand')} />
              <h3 className="mt-4 text-xl/7 font-semibold text-navy">{name}</h3>
              <p className="mt-4 text-xs text-muted">{blurb}</p>
              <Button variant="outline" to={`/recharge/${slug}`} className="mt-4">Select {name}</Button>
            </article>
          ))}
        </div>
      </Card>
    </RechargeLayout>
  )
}
