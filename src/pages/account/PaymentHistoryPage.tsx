import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Chevron from '../../components/ui/Chevron'
import { transactions } from '../../data/account'
import { cn } from '../../utils/format'
import AccountLayout from './AccountLayout'

const filters = { 'All services · November 2026': '', Flights: 'Flight', Buses: 'Bus', Recharges: 'recharge', Bills: 'bill' }
const tones = { Success: 'text-brand', Pending: 'text-amber-500', Failed: 'text-red-600' }

export default function PaymentHistoryPage() {
  const [filter, setFilter] = useState('')
  return (
    <AccountLayout trail title="Payment History" subtitle="All your travel and utility transactions.">
      <Card title="Recent transactions">
        <label className="block h-20 rounded-xl border border-line bg-soft px-4 py-3">
          <span className="block text-xs text-muted">Search or filter</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="mt-1 mr-2 field-sizing-content appearance-none bg-transparent text-sm font-semibold outline-none">
            {Object.entries(filters).map(([label, value]) => <option key={label} value={value}>{label}</option>)}
          </select>
          <Chevron />
        </label>
        <div className="mt-4 space-y-4">
          {transactions.filter((item) => item.title.includes(filter)).map(({ title, ref, status, to }) => (
            <Card lift key={ref} title={title}>
              <p className="text-xs text-muted">{ref} · 30 November 2026</p>
              <p className={cn('my-4 text-sm font-semibold', tones[status])}>{status}</p>
              <Button variant="outline" to={to}>{status === 'Success' ? 'View Receipt' : 'Check Transaction'}</Button>
            </Card>
          ))}
        </div>
      </Card>
    </AccountLayout>
  )
}
