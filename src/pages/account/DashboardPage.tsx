import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'
import AccountLayout from './AccountLayout'

const stats = [['Total Bookings', 12], ['Completed', 8], ['Upcoming', 3], ['Cancelled', 1]]
const recent = [['Flight ticket', '₹5,420'], ['Mobile recharge', '₹299'], ['Electricity bill', '₹1,840']]

export default function DashboardPage() {
  const { user } = useAuth()
  return (
    <AccountLayout title="Dashboard" subtitle={`Welcome back, ${user?.firstName || 'there'}. Your next journey starts here.`}>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <Card lift key={label} title={label}><p className="text-[2.5rem]/[3.25rem] font-bold text-brand">{value}</p></Card>
        ))}
      </div>
      <Card title="Your upcoming trip">
        <p className="text-[1.75rem]/9 font-bold text-navy">New Delhi → Mumbai</p>
        <p className="my-4 leading-[1.375rem]">05 December 2026 · 08:00 → 10:10<br />IndiGo · 6E 2031 · PNR Q7LM2K<br />Booking ID T2P-FL-261205 · Aarav Sharma</p>
        <Button to="/account/bookings/flight">View Booking</Button>
      </Card>
      <Card title="Recent transactions">
        <ul className="mb-4 leading-[1.375rem]">
          {recent.map(([label, amount]) => <li key={label}>{label}&nbsp; ·&nbsp; 30 Nov 2026&nbsp; ·&nbsp; {amount}&nbsp; ·&nbsp; Success</li>)}
        </ul>
        <Button variant="outline" to="/account/payments">View All Transactions</Button>
      </Card>
    </AccountLayout>
  )
}
