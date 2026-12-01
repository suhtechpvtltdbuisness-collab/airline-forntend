import Button from '../../components/ui/Button'
import { bookingViews } from '../../data/account'
import AccountLayout from './AccountLayout'
import BookingList from './BookingList'

type View = keyof typeof bookingViews

export default function BookingsPage({ view }: { view: View }) {
  const tabs: [View, string, string][] = [
    ['upcoming', 'Upcoming', '/account/bookings'],
    ['completed', 'Completed', '/account/bookings/completed'],
    ['cancelled', 'Cancelled', '/account/bookings/cancelled'],
  ]
  return (
    <AccountLayout {...bookingViews[view]} trail>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {tabs.map(([id, label, to]) => <Button key={id} to={to} variant={id === view ? 'primary' : 'outline'}>{label}</Button>)}
      </div>
      <BookingList view={view} />
    </AccountLayout>
  )
}
