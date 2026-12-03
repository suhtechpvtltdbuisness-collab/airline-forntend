import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useBooking } from '../../context/BookingContext'
import { plans } from '../../data/services'
import LiveRecharge from './LiveRecharge'
import RechargeLayout from './RechargeLayout'

export default function PlansPage() {
  const operator = useSearchParams()[0].get('operator')
  return operator ? <LiveRecharge operatorId={operator} /> : <SamplePlans />
}

function SamplePlans() {
  const { mobile } = useBooking()
  return (
    <RechargeLayout title="Find your recharge plan" subtitle={`${mobile.operator} · ${mobile.number} · ${mobile.circle}`}>
      <Card title="Browse plans">
        <p className="mb-4 flex flex-wrap gap-4 text-sm font-semibold text-brand">
          <span>Popular</span><span>Data</span><span>Unlimited</span><span>Long validity</span>
        </p>
        <div className="space-y-4">
          {plans.map(({ price, details }, index) => (
            <Card lift key={price} title={`₹${price}`}>
              <p className="text-muted">{details}</p>
              <p className="my-4 text-xs text-muted">Sample plan · Provider availability may change.</p>
              <Button to={index === 0 ? '/recharge/mobile/review' : undefined} disabled={index > 0}>
                {index === 0 ? `Select ₹${price} Plan` : 'Sample · not selected'}
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </RechargeLayout>
  )
}
