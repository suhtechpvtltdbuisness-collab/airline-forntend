import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText, query } from '../../lib/api'
import { dateTime, money, receiptPath, type Transaction } from '../../lib/bills'
import { useAuth } from '../../context/AuthContext'
import BillLayout from './BillLayout'
import Rows from './Rows'

export default function TransactionsPage() {
  const { user } = useAuth()
  const [found, setFound] = useState<Transaction[] | null>(null)
  const [error, setError] = useState('')

  const search = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim()
    setError('')
    setFound(null)
    try {
      const criteria = text('txnRefId') ? { txnRefId: text('txnRefId') } : { from: text('from'), to: text('to') }
      setFound(await customerClient.call<Transaction[]>(`/b2c/bills/transactions${query(criteria)}`, { auth: true }))
    } catch (failure) { setError(errorText(failure)) }
  }

  return (
    <BillLayout title="Search transaction" subtitle="Find a bill payment by its B-Connect Transaction ID, or by date.">
      <Card title="Search by">
        <form onSubmit={search} className="space-y-4">
          <Field label="B-Connect Transaction ID" name="txnRefId" maxLength={20} />
          <p className="text-center text-xs text-muted">or by mobile number and date range</p>
          <Field label="Mobile number (verified by OTP at sign in)" value={user?.mobile?.slice(-10) ?? ''} readOnly />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="From" name="from" type="date" />
            <Field label="To" name="to" type="date" />
          </div>
          <LiveStatus error={error} />
          <Button type="submit">Search</Button>
        </form>
      </Card>
      {found && !found.length && <p className="text-muted">No transaction found.</p>}
      {found?.map((txn) => (
        <Card key={txn.orderId} title={txn.billerName}>
          <Rows rows={[
            ['Agent ID', txn.agentId],
            ['Amount', money(txn.amountPaise)],
            ['Transaction date', dateTime(txn.txnDate)],
            ['B-Connect Transaction ID', txn.txnRefId],
            ['Status', txn.txnStatus],
          ]} />
          <Link to={receiptPath(txn.orderId)} className="font-semibold text-brand">View receipt</Link>
        </Card>
      ))}
    </BillLayout>
  )
}
