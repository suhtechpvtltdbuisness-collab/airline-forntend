import { useState, type FormEvent } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { rupees, type Priced } from '../../lib/live'
import { useApi } from '../../lib/useApi'
import { inr } from '../../utils/format'
import RechargeLayout from './RechargeLayout'

interface Plan extends Priced { id: string; description?: string; details?: string }

export default function LiveRecharge({ operatorId }: { operatorId: string }) {
  const { status } = useAuth()
  const { data, error } = useApi<Plan[]>(`/b2c/recharge/plans?operatorId=${encodeURIComponent(operatorId)}`)
  const [mobile, setMobile] = useState('')
  const [result, setResult] = useState({ order: '', error: '', busy: false })

  const buy = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const planId = String(new FormData(event.currentTarget).get('planId'))
    setResult({ order: '', error: '', busy: true })
    try {
      const order = await customerClient.call<{ id: string }>('/b2c/recharge/orders', { method: 'POST', auth: true, body: { mobile, operatorId, planId } })
      setResult({ order: order.id, error: '', busy: false })
    } catch (failure) {
      setResult({ order: '', error: errorText(failure), busy: false })
    }
  }

  return (
    <RechargeLayout title="Find your recharge plan" subtitle={operatorId}>
      <LiveStatus loading={!data && !error} error={error} />
      {data && (
        <form onSubmit={buy} className="space-y-4">
          <Card title="Choose a plan">
            <div className="space-y-3">
              {data.map((plan) => (
                <label key={plan.id} className="flex items-center gap-3">
                  <input type="radio" name="planId" value={plan.id} required />
                  <span>{rupees(plan) !== undefined && <strong>{inr(rupees(plan)!)} · </strong>}{plan.description ?? plan.details ?? plan.id}</span>
                </label>
              ))}
              <Field label="Mobile number" type="tel" pattern="[0-9]{10}" title="10 digits" value={mobile} onChange={(event) => setMobile(event.target.value)} required />
              <LiveStatus error={result.error} />
              {result.order && <p role="status" className="text-sm font-semibold text-brand">Order {result.order} created, awaiting payment.</p>}
              {status === 'authed' ? <Button type="submit" disabled={result.busy || Boolean(result.order)}>Create Recharge Order</Button> : <Button to="/login">Sign in to recharge</Button>}
            </div>
          </Card>
        </form>
      )}
    </RechargeLayout>
  )
}
