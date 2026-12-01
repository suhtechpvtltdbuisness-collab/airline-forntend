import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { services } from '../../data/services'
import { cn } from '../../utils/format'
import RechargeLayout from './RechargeLayout'

export default function HubPage() {
  return (
    <RechargeLayout title="Recharge & pay bills in seconds" subtitle="Your everyday essentials, all in one convenient place.">
      <Card title="What would you like to pay?">
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map(({ slug, name, blurb, icon: Icon, amber }) => (
            <article key={slug} className="rounded-2xl border border-line p-6">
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
