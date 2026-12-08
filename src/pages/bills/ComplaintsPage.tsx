import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import { dateTime, type Complaint } from '../../lib/bills'
import { useApi } from '../../lib/useApi'
import BillLayout from './BillLayout'
import Rows from './Rows'
import Select from './Select'

export default function ComplaintsPage() {
  const txn = useSearchParams()[0].get('txn') ?? ''
  const reasons = useApi<string[]>('/b2c/bills/complaint-dispositions').data
  const mine = useApi<Complaint[]>('/b2c/bills/complaints', true)
  const [registered, setRegistered] = useState<Complaint | null>(null)
  const [tracked, setTracked] = useState<Complaint | null>(null)
  const [errors, setErrors] = useState({ register: '', track: '' })
  const [busy, setBusy] = useState(false)

  const register = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const body = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setErrors((all) => ({ ...all, register: '' }))
    try {
      setRegistered(await customerClient.call<Complaint>('/b2c/bills/complaints', { method: 'POST', auth: true, body }))
      mine.reload()
    } catch (failure) { setErrors((all) => ({ ...all, register: errorText(failure) })) } finally { setBusy(false) }
  }

  const track = async (complaintId: string) => {
    setTracked(null)
    setErrors((all) => ({ ...all, track: '' }))
    try {
      setTracked(await customerClient.call<Complaint>(`/b2c/bills/complaints/${encodeURIComponent(complaintId)}`, { auth: true }))
    } catch (failure) { setErrors((all) => ({ ...all, track: errorText(failure) })) }
  }

  return (
    <BillLayout title="Complaints" subtitle="Register a complaint about a bill payment, or track one.">
      <Card title="Register a complaint">
        <form onSubmit={register} className="space-y-4">
          <Field label="Type of complaint" value="Transaction" readOnly />
          <Field label="B-Connect Transaction ID" name="txnRefId" defaultValue={txn} required maxLength={20} />
          <Button variant="outline" to="/recharge/bills/transactions">Find the ID by date</Button>
          <Select label="Complaint disposition" name="disposition" required defaultValue="">
            <option value="" disabled>Select a reason</option>
            {reasons?.map((reason) => <option key={reason} value={reason}>{reason}</option>)}
          </Select>
          <Field label="Complaint description" name="description" required minLength={5} maxLength={250} />
          <LiveStatus error={errors.register} />
          <Button type="submit" disabled={busy}>Submit Complaint</Button>
        </form>
        {registered && (
          <div role="status" className="mt-4">
            <Rows rows={[['Complaint assigned to', registered.assignedTo], ['Complaint ID', registered.complaintId]]} />
          </div>
        )}
      </Card>

      <Card title="Track a complaint">
        <form onSubmit={(event) => { event.preventDefault(); track(String(new FormData(event.currentTarget).get('complaintId')).trim()) }} className="space-y-4">
          <Field label="Complaint ID" name="complaintId" required />
          <LiveStatus error={errors.track} />
          <Button type="submit">Track</Button>
        </form>
        {tracked && (
          <div role="status" className="mt-4">
            <Rows rows={[['Complaint ID', tracked.complaintId], ['Status', tracked.status], ['Assigned to', tracked.assignedTo], ['Remarks', tracked.remarks]]} />
          </div>
        )}
      </Card>

      {Boolean(mine.data?.length) && (
        <Card title="My complaints">
          <div className="space-y-3">
            {mine.data!.map((item) => (
              <button key={item.complaintId} type="button" onClick={() => track(item.complaintId)} className="card block w-full bg-white px-4 py-3 text-left">
                <span className="font-semibold text-navy">{item.complaintId}</span> · {item.status}
                <span className="block text-xs text-muted">{item.txnRefId} · {dateTime(item.createdAt)}</span>
              </button>
            ))}
          </div>
        </Card>
      )}
    </BillLayout>
  )
}
