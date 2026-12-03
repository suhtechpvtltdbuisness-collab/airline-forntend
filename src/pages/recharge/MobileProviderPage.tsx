import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { useApi } from '../../lib/useApi'
import RechargeLayout from './RechargeLayout'

const operators = ['Jio', 'Airtel', 'Vi', 'BSNL']

export default function MobileProviderPage() {
  const [query, setQuery] = useState('')
  const { data, error } = useApi<{ id: string; name?: string }[]>('/b2c/recharge/operators')
  return (
    <RechargeLayout title="Choose your mobile provider" subtitle="Select your operator to find the right recharge plans.">
      <Card title="Find a provider">
        <div className="space-y-4">
          <Field label="Search providers" placeholder="Search by operator name" value={query} onChange={(e) => setQuery(e.target.value)} />
          <LiveStatus loading={!data && !error} error={error} sample />
          {data?.filter(({ id, name = id }) => name.toLowerCase().includes(query.toLowerCase())).map(({ id, name = id }) => (
            <Card lift key={id} title={name}>
              <Button variant="outline" to={`/recharge/mobile/plans?operator=${encodeURIComponent(id)}`}>Select {name}</Button>
            </Card>
          ))}
          {!data && operators.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => (
            <Card lift key={name} title={name}>
              <p className="mb-4 text-xs text-muted">Prepaid mobile recharge</p>
              {/* Only Jio has sample plans in this prototype. */}
              <Button variant="outline" to={name === 'Jio' ? '/recharge/mobile/details' : undefined} disabled={name !== 'Jio'}>
                {name === 'Jio' ? 'Select Jio' : 'Sample option'}
              </Button>
            </Card>
          ))}
        </div>
      </Card>
    </RechargeLayout>
  )
}
