import { useState } from 'react'
import Card from '../../components/ui/Card'
import AccountLayout from './AccountLayout'
import OrderList from './OrderList'

const filters = { 'All services': '', Flights: 'FLIGHT', Buses: 'BUS', Recharges: 'RECHARGE', Bills: 'BILL' }

export default function PaymentHistoryPage() {
  const [type, setType] = useState('')
  return (
    <AccountLayout trail title="Payment History" subtitle="All your travel and utility transactions.">
      <Card title="Recent transactions">
        <label className="block rounded-xl border border-line bg-soft px-4 py-3">
          <span className="block text-xs text-muted">Filter by service</span>
          <select value={type} onChange={(event) => setType(event.target.value)} className="mt-1 w-full bg-transparent text-sm font-semibold outline-none">
            {Object.entries(filters).map(([label, value]) => <option key={label} value={value}>{label}</option>)}
          </select>
        </label>
      </Card>
      <OrderList params={{ type }} empty="No transactions yet." />
    </AccountLayout>
  )
}
