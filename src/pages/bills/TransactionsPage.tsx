import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText, query } from '../../lib/api'
import { dateTime, money, type Transaction } from '../../lib/bills'
import BillLayout from './BillLayout'
import MobileLookup, { type Lookup } from './MobileLookup'
import OrDivider from './OrDivider'

/** Bharat Connect "Search Transaction": by B-Connect Txn ID, or by mobile number and date range with an OTP. */
export default function TransactionsPage() {
  const [found, setFound] = useState<Transaction[] | null>(null)
  const [error, setError] = useState('')

  const search = async (criteria: Record<string, string>) => {
    setError('')
    setFound(null)
    try {
      setFound(await customerClient.call<Transaction[]>(`/b2c/bills/transactions${query(criteria)}`, { auth: true }))
    } catch (failure) { setError(errorText(failure)) }
  }
  const byTxn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    search({ txnRefId: String(new FormData(event.currentTarget).get('txnRefId') ?? '').trim() })
  }

  return (
    <BillLayout screen="Transaction Status" title="Search Transaction" subtitle="Check the status of your bill payment using the B-Connect Transaction ID or your mobile number.">
      <Card title="Query Transaction">
        <div className="space-y-5">
          <form onSubmit={byTxn} className="grid items-end gap-4 sm:grid-cols-[minmax(0,1fr)_10rem]">
            <Field label="B-Connect Transaction ID (received in the payment response)" name="txnRefId" required minLength={12} maxLength={20} pattern="[A-Za-z0-9]{12,20}" />
            <Button type="submit">Search</Button>
          </form>
          <OrDivider />
          <div>
            <p className="mb-3 text-sm font-semibold text-navy">Mobile number and date range <span className="font-normal text-muted">(an OTP is sent to the number)</span></p>
            <MobileLookup action="Search" onVerified={({ mobile, from, to, lookupToken }: Lookup) => search({ mobile, from, to, lookupToken })} />
          </div>
          <LiveStatus error={error} />
        </div>
      </Card>

      {found && (
        <Card title="Transaction details">
          {!found.length ? <p className="text-muted">No transaction found.</p> : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="text-xs text-muted">
                  <tr className="border-b border-line">
                    {['Agent ID', 'Amount', 'Biller Name', 'Transaction Date', 'B-Connect Transaction ID', 'Transaction Status'].map((h) => <th key={h} className="py-2 pr-3 font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="font-semibold text-navy">
                  {found.map((txn) => (
                    <tr key={txn.orderId} className="border-b border-line last:border-0">
                      <td className="py-3 pr-3 break-all">{txn.agentId}</td>
                      <td className="py-3 pr-3">{money(txn.amountPaise)}</td>
                      <td className="py-3 pr-3">{txn.billerName}</td>
                      <td className="py-3 pr-3">{dateTime(txn.txnDate)}</td>
                      <td className="py-3 pr-3 break-all">{txn.txnRefId ?? 'NA'}</td>
                      <td className="py-3 pr-3">{txn.txnStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}
    </BillLayout>
  )
}
