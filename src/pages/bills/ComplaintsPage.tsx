import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText, query } from '../../lib/api'
import { dateTime, money, type Complaint, type Transaction } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BillLayout from './BillLayout'
import Choice from './Choice'
import OrDivider from './OrDivider'
import MobileLookup, { type Lookup } from './MobileLookup'
import Rows from './Rows'
import Select from './Select'

/**
 * Bharat Connect complaint registration. Exactly four inputs: type of complaint (Transaction),
 * the B-Connect Txn ID or mobile number and date range, the disposition, and a description.
 */
export default function ComplaintsPage() {
  const reasons = useApi<string[]>('/b2c/bills/complaint-dispositions').data
  const [txnRefId, setTxnRefId] = useState(useSearchParams()[0].get('txn') ?? '')
  const [lookup, setLookup] = useState<Lookup | null>(null)
  const [payments, setPayments] = useState<Transaction[] | null>(null)
  const [registered, setRegistered] = useState<Complaint | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const found = async (verified: Lookup) => {
    setError('')
    try {
      const { mobile, from, to, lookupToken } = verified
      const list = (await customerClient.call<Transaction[]>(`/b2c/bills/transactions${query({ mobile, from, to, lookupToken })}`, { auth: true })).filter((t) => t.txnRefId)
      setLookup(verified)
      setPayments(list)
      if (list[0]?.txnRefId) setTxnRefId(list[0].txnRefId)
    } catch (failure) { setError(errorText(failure)) }
  }
  // The token only helps for a payment found with it.
  const viaMobile = Boolean(lookup && payments?.some((t) => t.txnRefId === txnRefId))

  const register = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = {
      complaintType: 'Transaction',
      txnRefId: txnRefId.trim(),
      disposition: String(form.get('disposition') ?? ''),
      description: String(form.get('description') ?? '').trim(),
      ...(viaMobile && lookup ? { mobile: lookup.mobile, lookupToken: lookup.lookupToken } : {}),
    }
    setBusy(true)
    setError('')
    try {
      setRegistered(await customerClient.call<Complaint>('/b2c/bills/complaints', { method: 'POST', auth: true, body }))
    } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }

  if (registered) {
    return (
      <BillLayout screen="Raise Complaint" title="Complaint registered" subtitle="Your complaint has been registered successfully.">
        <Card title="Complaint registration response">
          <Rows rows={[['Complaint Assigned', registered.assignedTo], ['Complaint ID', registered.complaintId]]} />
          <p className="mb-4 text-sm text-muted">Keep your Complaint ID. You can track the status of your complaint using it.</p>
          <Button to={`/recharge/bills/complaints/track?id=${encodeURIComponent(registered.complaintId)}`}>Track Complaint</Button>
        </Card>
      </BillLayout>
    )
  }

  return (
    <BillLayout screen="Raise Complaint" title="Complaint Registration" subtitle="Raise a complaint about a bill payment.">
      <Card title="Bharat Connect – Raise Complaint" className="p-5!">
        {/* Tighter than the shared form styles: shorter boxes and buttons, smaller gaps. */}
        <form onSubmit={register} className="space-y-3 [&_.h-13]:h-11 [&_.h-20]:h-16 [&_.h-20]:py-2 [&_.py-3]:py-2 [&_.space-y-4]:space-y-3 [&_.gap-4]:gap-3">
          <Choice legend="Type of complaint" name="complaintType" value="Transaction" options={[{ value: 'Transaction', label: 'Transaction' }]} />
          <Field label="B-Connect Transaction ID (received in the payment response)" name="txnRefId" value={txnRefId} onChange={(event) => setTxnRefId(event.target.value)} required minLength={12} maxLength={20} pattern="[A-Za-z0-9]{12,20}" />
          <OrDivider />
          <div>
            <p className="mb-2 text-sm font-semibold text-navy">Mobile number and date range <span className="font-normal text-muted">(an OTP is sent to the number)</span></p>
            {!lookup && <MobileLookup action="Find transactions" onVerified={found} />}
            {payments && (payments.length ? (
              <fieldset className="space-y-2">
                <legend className="mb-2 text-sm text-muted">Select the transaction for {lookup?.mobile}</legend>
                {payments.map((t) => (
                  <label key={t.txnRefId} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3 text-sm">
                    <input type="radio" name="picked" className="mt-1 size-4 accent-brand" checked={txnRefId === t.txnRefId} onChange={() => setTxnRefId(t.txnRefId ?? '')} />
                    <span>
                      <span className="block font-semibold text-navy">{t.billerName} · {money(t.amountPaise)}</span>
                      <span className="block text-muted">B-Connect Transaction ID {t.txnRefId} · {dateTime(t.txnDate)} · {t.txnStatus}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
            ) : <p className="text-muted">No transaction was found for this mobile number in these dates.</p>)}
          </div>

          <Select label="Complaint disposition" name="disposition" required defaultValue="">
            <option value="" disabled>Select a reason</option>
            {reasons?.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
          </Select>
          <Field label="Complaint description" name="description" required minLength={5} maxLength={250} />
          <LiveStatus error={error} />
          <Button type="submit" disabled={busy}>Submit Complaint</Button>
        </form>
      </Card>
    </BillLayout>
  )
}
