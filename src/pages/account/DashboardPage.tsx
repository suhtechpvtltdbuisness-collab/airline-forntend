import { useEffect, useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'
import { customerClient } from '../../lib/api'
import type { Order } from '../../lib/orders'
import AccountLayout from './AccountLayout'
import OrderList from './OrderList'

const stats = [['Total Bookings', ''], ['Completed', 'completed'], ['Upcoming', 'upcoming'], ['Cancelled', 'cancelled']]

/** Reads only the total from the paging details of an order list. */
function useCount(view: string) {
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => {
    let cancelled = false
    customerClient.full<Order[]>(`/b2c/orders?limit=1${view && `&view=${view}`}`, { auth: true })
      .then(({ meta }) => { if (!cancelled) setCount(meta?.total ?? null) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [view])
  return count
}

function Stat({ label, view }: { label: string; view: string }) {
  return <Card lift title={label}><p className="text-[2.5rem]/[3.25rem] font-bold text-brand">{useCount(view) ?? '—'}</p></Card>
}

export default function DashboardPage() {
  const { user } = useAuth()
  return (
    <AccountLayout title="Dashboard" subtitle={`Welcome back, ${user?.firstName || 'there'}. Your next journey starts here.`}>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(([label, view]) => <Stat key={label} label={label} view={view} />)}
      </div>
      <h2 className="text-xl font-semibold text-navy">Upcoming trips</h2>
      <OrderList params={{ view: 'upcoming', limit: '3' }} empty="No upcoming trips." />
      <h2 className="text-xl font-semibold text-navy">Recent transactions</h2>
      <OrderList params={{ limit: '3' }} empty="No transactions yet." />
      <Button variant="outline" to="/account/payments">View All Transactions</Button>
    </AccountLayout>
  )
}
