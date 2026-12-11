import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { customerClient, errorText } from '../../lib/api'
import type { Complaint } from '../../lib/bills'
import BillLayout from './BillLayout'
import Rows from './Rows'
import Select from './Select'

/** Bharat Connect complaint tracking: by Complaint ID and type of complaint only. */
export default function ComplaintTrackPage() {
  const given = useSearchParams()[0].get('id') ?? ''
  const [tracked, setTracked] = useState<Complaint | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const track = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const id = String(form.get('complaintId') ?? '').trim()
    const type = String(form.get('complaintType') ?? 'Transaction')
    setBusy(true)
    setError('')
    setTracked(null)
    try {
      setTracked(await customerClient.call<Complaint>(`/b2c/bills/complaints/${encodeURIComponent(id)}?complaintType=${encodeURIComponent(type)}`, { auth: true }))
    } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }

  return (
    <BillLayout screen="Check Complaint Status" title="Complaint Tracking" subtitle="Check the status of your complaint.">
      <Card title="Check Complaint Status">
        <form onSubmit={track} className="space-y-4">
          <p className="text-sm text-muted">Check the complaint status using the Complaint ID.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Complaint ID" name="complaintId" defaultValue={given} required pattern="[A-Za-z0-9]{6,30}" />
            <Select label="Type of complaint" name="complaintType" required defaultValue="Transaction">
              <option value="Transaction">Transaction</option>
            </Select>
          </div>
          <LiveStatus error={error} />
          <Button type="submit" disabled={busy}>Submit</Button>
        </form>
      </Card>
      {tracked && (
        <Card title="Complaint status">
          <div role="status">
            <Rows rows={[['Complaint Assigned', tracked.assignedTo], ['Complaint ID', tracked.complaintId], ['Complaint Reason', tracked.disposition], ['Complaint Status', tracked.status]]} />
          </div>
        </Card>
      )}
    </BillLayout>
  )
}
