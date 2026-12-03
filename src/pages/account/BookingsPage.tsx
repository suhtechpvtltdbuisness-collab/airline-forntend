import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { bookingViews } from '../../data/account'
import AccountLayout from './AccountLayout'
import OrderList from './OrderList'

type View = keyof typeof bookingViews

export default function BookingsPage({ view }: { view: View }) {
  const type = useSearchParams()[0].get('type') ?? ''
  const suffix = type ? `?type=${type}` : ''
  const tabs: [View, string, string][] = [
    ['upcoming', 'Upcoming', '/account/bookings'],
    ['completed', 'Completed', '/account/bookings/completed'],
    ['cancelled', 'Cancelled', '/account/bookings/cancelled'],
  ]
  return (
    <AccountLayout {...bookingViews[view]} trail>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {tabs.map(([id, label, to]) => <Button key={id} to={to + suffix} variant={id === view ? 'primary' : 'outline'}>{label}</Button>)}
      </div>
      <OrderList params={{ view, type }} empty={`No ${view} bookings yet.`} />
    </AccountLayout>
  )
}
